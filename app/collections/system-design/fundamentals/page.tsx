import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, ExternalLink } from "lucide-react";
import {
  designCollection,
  designReadings,
  primer,
} from "@/lib/design-curriculum";

export const metadata: Metadata = {
  title: primer.title + " · System Design",
  description: primer.summary,
};

export default function SystemDesignPrimer() {
  const first = designReadings[0];
  return (
    <article className="shell subpage lesson-page system-design primer-page">
      <header className="primer-head">
        <div className="reader-label">
          <Link href={designCollection}>System Design</Link>
          <ChevronRight size={12} />
          <Link href={designCollection + "#fundamentals"}>Fundamentals</Link>
          <ChevronRight size={12} />
          Primer
        </div>
        <h1>{primer.title}</h1>
        <p>
          A system accepts work, decides what to do, and remembers what
          happened. Start with those three responsibilities and you can read a
          much larger architecture diagram.
        </p>
      </header>
      <figure className="primer-diagram">
        <Image
          src="/plates/request-path.svg"
          alt="A client sends a request to a service. The service reads or writes a store and uses the result to respond to the client."
          width={540}
          height={280}
          preload
        />
        <figcaption>
          <strong>How to read the arrows</strong> Follow the solid arrows to see
          who asks for work. Follow the dashed arrows back to see who learns the
          result. Each network hop can finish on one side while the other side
          is still waiting.
        </figcaption>
      </figure>
      <div className="primer-body">
        <section className="reading-section long-read">
          <h2>What runs where?</h2>
          <p>
            A client is the program making a request. A server is a program
            listening for one. These are roles. A service answering a browser
            can become a client when it calls a database. A hostname gives
            callers a stable name, and DNS helps resolve that name to a network
            address. HTTPS protects the connection to the endpoint and lets the
            client verify its identity.
          </p>
          <p>
            The API defines which operations the service accepts, what
            information callers must supply, and what each response means. A
            successful reply might mean the result is durably stored, or that
            work has been accepted into a queue. The distinction matters when a
            client decides whether it can move on.
          </p>
        </section>
        <section className="reading-section long-read">
          <h2>Which state needs to survive?</h2>
          <p>
            State is information that affects a future answer. A variable in a
            running process disappears when that process restarts. A durable
            store is designed to preserve committed data across specified
            failures. A cache keeps reusable copies that the service should be
            able to retrieve or rebuild.
          </p>
          <p>
            A stateless request handler keeps the information required by the
            next request outside its own process, or receives it again from the
            client. Any healthy handler can then serve the next request. Its
            database is still stateful. Replacing a database owner requires
            knowing which copy can continue the accepted history.
          </p>
        </section>
        <section className="reading-section long-read">
          <h2>What changes as traffic grows?</h2>
          <p>
            Throughput measures completed work per unit of time. Latency
            measures how long one operation takes. A busy resource can make
            arrivals wait in a queue, so latency may climb even while throughput
            holds steady. Find where the wait occurs before deciding what to
            scale.
          </p>
          <dl className="primer-definitions">
            <div>
              <dt>Scale up</dt>
              <dd>
                Give one machine more capacity, such as memory for a larger
                working set. That machine still has a physical ceiling.
              </dd>
            </div>
            <div>
              <dt>Scale out</dt>
              <dd>
                Add machines and distribute work. A load balancer can spread
                incoming requests among ready handlers. Shared state may require
                partitioning or coordination.
              </dd>
            </div>
            <div>
              <dt>Move work or copies</dt>
              <dd>
                A CDN can serve eligible content near clients. A queue lets
                background work finish later. Both change which work sits on the
                critical path of a response.
              </dd>
            </div>
          </dl>
        </section>
        <section className="reading-section long-read">
          <h2>What does a timeout tell the caller?</h2>
          <p>
            A timeout means the caller stopped waiting. The request might never
            have arrived, or the store might already have committed the change
            before the response was lost. Retrying safely requires a way to
            recognize the same operation or query its outcome.
          </p>
          <p>
            Availability asks whether a service can respond when needed.
            Durability asks which acknowledged data survives a failure. Replicas
            can keep serving when a machine goes down. A backup can also recover
            an earlier state after a bad change reaches every replica. Define
            the promise before choosing either mechanism.
          </p>
        </section>
        <div className="original-source">
          <div className="eyebrow">
            <BookOpen size={14} /> Further reading
          </div>
          <h3>How the web works</h3>
          <p>MDN’s introduction to clients, servers, DNS, and HTTP.</p>
          <a
            className="quiet-link"
            href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"
          >
            Read on MDN <ExternalLink size={14} />
          </a>
        </div>
        <Link className="next-lesson" href={first.href}>
          <span>
            <small className="eyebrow">{first.nextLabel}</small>
            <strong>{first.title}</strong>
          </span>
          <ArrowRight size={21} />
        </Link>
      </div>
    </article>
  );
}
