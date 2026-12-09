type NodeKind = "service" | "store" | "queue";
type DesignNode = { id: string; label: string; column: number; row: number; kind: NodeKind };
type Connection = { from: string; to: string; purpose: string; background: boolean };
export type DesignTopology = { nodes: DesignNode[]; edges: Connection[] };

function node(
  id: string,
  label: string,
  column: number,
  row: number,
  kind: NodeKind = "service",
): DesignNode {
  return { id, label, column, row, kind };
}
function edge(from: string, to: string, purpose: string, background = false): Connection {
  return { from, to, purpose, background };
}

export const designTopologies: Record<string, DesignTopology> = {
  "design-url-shortener": {
    nodes: [
      node("visitor", "Visitor", 0, 1),
      node("edge", "Edge cache", 1, 1),
      node("links", "Link mappings", 2, 1, "store"),
      node("owner", "Link owner", 1, 0),
      node("api", "Edit API", 2, 0),
      node("clicks", "Click stream", 2, 2, "queue"),
      node("stats", "Analytics", 3, 2),
    ],
    edges: [
      edge("visitor", "edge", "Resolve a public short code."),
      edge("edge", "links", "Fetch the current mapping on a miss."),
      edge("owner", "api", "Authorize an edit with its expected revision."),
      edge("api", "links", "Commit the new destination and revision."),
      edge("api", "edge", "Invalidate the old edge entry.", true),
      edge("edge", "clicks", "Emit a click event off the redirect path.", true),
      edge("clicks", "stats", "Build delayed traffic counts.", true),
    ],
  },
  "design-chat": {
    nodes: [
      node("sender", "Sender", 0, 0),
      node("gateway", "Gateway", 1, 1),
      node("room", "Room owner", 2, 0),
      node("history", "Room history", 3, 0, "store"),
      node("dispatch", "Dispatcher", 2, 2),
      node("phone", "Phone", 3, 2),
    ],
    edges: [
      edge("sender", "gateway", "Submit a send with a stable client message ID."),
      edge("gateway", "room", "Check room membership and route the command."),
      edge("room", "history", "Append at the room’s next sequence before acceptance."),
      edge("room", "dispatch", "Dispatch committed events.", true),
      edge("dispatch", "phone", "Push to connected devices.", true),
      edge(
        "phone",
        "history",
        "Backfill authorized history after the device cursor through the history API.",
      ),
    ],
  },
  "design-feed": {
    nodes: [
      node("author", "Publisher", 0, 0),
      node("posts", "Author timeline", 1, 0, "store"),
      node("fanout", "Fan-out queue", 2, 0, "queue"),
      node("inbox", "Inbox IDs", 3, 0, "store"),
      node("merge", "Feed reader", 2, 2),
      node("reader", "Viewer", 3, 2),
    ],
    edges: [
      edge("author", "posts", "Commit one authoritative post."),
      edge("posts", "fanout", "Schedule ordinary posts for their active audience.", true),
      edge("fanout", "inbox", "Insert one candidate per follower and post.", true),
      edge("inbox", "merge", "Read precomputed ordinary candidates."),
      edge("posts", "merge", "Pull popular authors’ recent posts."),
      edge("merge", "reader", "Filter visibility, rank the candidates and return a page."),
    ],
  },
  "design-media": {
    nodes: [
      node("creator", "Creator", 0, 1),
      node("source", "Original object", 1, 1, "store"),
      node("encode", "Transcoder", 2, 0),
      node("segments", "Segments", 3, 0, "store"),
      node("manifest", "Ready manifest", 3, 1, "store"),
      node("cdn", "CDN", 2, 2),
      node("player", "Player", 1, 2),
    ],
    edges: [
      edge("creator", "source", "Upload authorized parts and complete the original."),
      edge("source", "encode", "Schedule work for the verified object version.", true),
      edge("encode", "segments", "Produce immutable renditions.", true),
      edge("segments", "manifest", "Validate the full inventory before publication.", true),
      edge("manifest", "cdn", "Expose only the published version and its referenced objects."),
      edge("cdn", "player", "Serve playlists and segments at the chosen bitrate."),
    ],
  },
  "design-search": {
    nodes: [
      node("catalog", "Catalog", 0, 0, "store"),
      node("changes", "Change log", 1, 0, "queue"),
      node("indexer", "Indexer", 2, 0),
      node("index", "Search index", 3, 1, "store"),
      node("shopper", "Shopper", 0, 2),
      node("query", "Query API", 1, 2),
      node("rank", "Retrieval + rank", 2, 2),
    ],
    edges: [
      edge("catalog", "changes", "Publish committed revisions.", true),
      edge("changes", "indexer", "Resume from a durable source position.", true),
      edge("indexer", "index", "Apply newer documents and tombstones.", true),
      edge("shopper", "query", "Submit terms and authorized filters."),
      edge("query", "rank", "Analyze terms and bound the candidate set."),
      edge("rank", "index", "Retrieve and score candidates across shards."),
    ],
  },
  "design-ticketing": {
    nodes: [
      node("buyer", "Buyer", 0, 0),
      node("hold", "Hold API", 1, 0),
      node("seat", "Seat authority", 2, 0, "store"),
      node("workflow", "Payment workflow", 1, 2),
      node("provider", "Provider", 2, 2),
      node("callback", "Confirmation", 3, 1),
    ],
    edges: [
      edge("buyer", "hold", "Request a seat with a stable operation ID."),
      edge("hold", "seat", "Conditionally create the exclusive hold."),
      edge("hold", "workflow", "Start recoverable authorization against the current hold.", true),
      edge("workflow", "provider", "Send or reconcile the payment operation."),
      edge("provider", "callback", "Deliver the definitive outcome, possibly after expiry.", true),
      edge("callback", "seat", "Confirm only if the hold identity and expiry still allow it."),
    ],
  },
  "design-ledger": {
    nodes: [
      node("client", "Client", 0, 1),
      node("transfer", "Transfer API", 1, 1),
      node("journal", "Journal", 2, 1, "store"),
      node("balances", "Balances", 3, 1, "store"),
      node("reports", "Provider report", 1, 2),
      node("reconcile", "Reconciliation", 2, 2),
      node("review", "Review queue", 3, 2, "queue"),
    ],
    edges: [
      edge("client", "transfer", "Submit or recover a transfer by operation ID."),
      edge("transfer", "journal", "Commit the balanced postings under the funds policy."),
      edge(
        "journal",
        "balances",
        "Maintain the balance within the same posting transaction in this design.",
      ),
      edge("reports", "reconcile", "Import external settlement evidence.", true),
      edge("journal", "reconcile", "Compare internal postings at the same cutoff.", true),
      edge("reconcile", "review", "Surface unresolved differences for an owner.", true),
    ],
  },
  "design-file-sync": {
    nodes: [
      node("laptop", "Laptop", 0, 0),
      node("blocks", "Block store", 1, 0, "store"),
      node("phone", "Phone", 0, 2),
      node("sync", "Sync API", 1, 2),
      node("head", "File revisions", 2, 1, "store"),
      node("updates", "Change cursor", 3, 2, "queue"),
    ],
    edges: [
      edge("laptop", "blocks", "Upload only missing, authorized blocks."),
      edge("phone", "sync", "Submit a manifest and its expected base revision."),
      edge("laptop", "sync", "Publish after verifying the new blocks."),
      edge("sync", "head", "Conditionally advance the head or preserve a conflict."),
      edge("head", "blocks", "Resolve authorized manifest references for download."),
      edge("head", "updates", "Expose committed revisions to reconnecting devices.", true),
    ],
  },
  "design-notifications": {
    nodes: [
      node("event", "Business event", 0, 0),
      node("intent", "Intent store", 1, 0, "store"),
      node("prefs", "Preferences", 1, 2, "store"),
      node("scheduler", "Scheduler", 2, 1),
      node("push", "Push provider", 3, 0),
      node("email", "Email provider", 3, 2),
      node("status", "Delivery state", 3, 1, "store"),
    ],
    edges: [
      edge("event", "intent", "Persist a unique notification intent."),
      edge("intent", "scheduler", "Schedule allowed channels and retain the expiry.", true),
      edge("prefs", "scheduler", "Recheck current permissions to send."),
      edge("scheduler", "push", "Send through the scoped push queue.", true),
      edge("scheduler", "email", "Send eligible mail independently.", true),
      edge("push", "status", "Record the provider’s acceptance or error.", true),
      edge("email", "status", "Record the channel-specific outcome.", true),
    ],
  },
  "design-metrics": {
    nodes: [
      node("agents", "Agents", 0, 1),
      node("ingest", "Ingest gateway", 1, 1),
      node("buffer", "Durable buffer", 2, 0, "queue"),
      node("blocks", "Time blocks", 3, 1, "store"),
      node("alerts", "Dashboards", 1, 2),
      node("query", "Query planner", 2, 2),
    ],
    edges: [
      edge("agents", "ingest", "Submit authenticated batches of series samples."),
      edge("ingest", "buffer", "Enforce budgets and record the acknowledged data."),
      edge("buffer", "blocks", "Flush and compact time-bounded samples.", true),
      edge("alerts", "query", "Request a bounded time range and resolution."),
      edge("query", "blocks", "Prune by time and series, then aggregate."),
    ],
  },
};
