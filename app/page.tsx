import {
  WiggleShape, RingShape, BlobShape, SquiggleShape,
  MiniWave, GhostLetter, SwooshShape,
} from "@/components/auth/BackgroundShapes";
import LoginCard from "@/components/auth/LoginCard";

export default function LandlordLoginPage() {
  return (
    <div id="login-page" className="auth-page">

      {/* ── Decorative background shapes ─────────────────────── */}

      <div className="auth-deco auth-deco--spin" style={{ top: "2%", left: "50%", transform: "translateX(-50%)" }}>
        <RingShape id="r1" opacity={0.35} />
      </div>

      <div className="auth-deco auth-deco--float-a auth-deco--hide-sm" style={{ top: "16%", left: "6%" }}>
        <WiggleShape id="w1" opacity={0.28} />
      </div>

      <div className="auth-deco auth-deco--float-b auth-deco--hide-sm" style={{ top: "52%", left: "4%" }}>
        <WiggleShape id="w2" opacity={0.2} />
      </div>

      <div className="auth-deco auth-deco--shimmer auth-deco--hide-sm" style={{ bottom: "-4%", left: "1%" }}>
        <GhostLetter char="H" opacity={0.07} />
      </div>

      <div className="auth-deco auth-deco--float-c" style={{ bottom: "6%", left: "20%" }}>
        <RingShape id="r2" opacity={0.14} />
      </div>

      <div className="auth-deco auth-deco--float-b auth-deco--hide-sm" style={{ top: "8%", right: "3%" }}>
        <SwooshShape opacity={0.2} />
      </div>

      <div className="auth-deco auth-deco--float-a" style={{ top: "54%", right: "5%" }}>
        <SquiggleShape id="sq1" opacity={0.28} />
      </div>

      <div className="auth-deco auth-deco--float-c auth-deco--hide-sm" style={{ top: "75%", right: "17%" }}>
        <MiniWave id="m1" opacity={0.35} />
      </div>

      <div className="auth-deco auth-deco--float-b" style={{ bottom: "3%", right: "3%" }}>
        <BlobShape id="b1" opacity={0.16} />
      </div>

      {/* ── Login Card ───────────────────────────────────────── */}
      <LoginCard
        redirectTo="/landlord"
        portalLabel="Landlord Portal"
        otherPortalHref="/resident"
        otherPortalLabel="→ Sign in as Resident instead"
      />
    </div>
  );
}
