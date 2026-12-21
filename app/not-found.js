import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";

export default function NotFound() {
  return (
    <section className="sec">
      <div className="wrap why__in">
        <div>
          <span className="kicker">Wrong turn</span>
          <h1 style={{ fontSize: "clamp(40px,6vw,72px)" }}>This road doesn’t go anywhere.</h1>
          <p className="hero__lead">The page you were looking for isn’t here. You can head <Link href="/" className="hl">back home</Link>, or just get your quote below.</p>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
