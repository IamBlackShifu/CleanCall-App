import { useState } from "react";
import { View } from "react-native";
import type { ProductRoute } from "../product-navigation";
import { Action } from "../onboarding/Primitives";
import { OnboardingPreview } from "../OnboardingPreview";
import {
  Badge,
  Card,
  Choice,
  Copy,
  Empty,
  Heading,
  Notice,
  Row,
  s,
} from "./UI";
export function CleanerScreens({
  route,
  go,
}: {
  route: ProductRoute;
  go: (route: ProductRoute) => void;
}) {
  const [response, setResponse] = useState<"pending" | "accepted" | "declined">(
    "pending",
  );
  const [days, setDays] = useState<string[]>(["Monday", "Wednesday"]);
  const [period, setPeriod] = useState("Morning");
  const [saved, setSaved] = useState(false);
  if (route === "Today")
    return (
      <>
        <Heading eyebrow="CLEANER SPACE" title="Your business. Your rhythm.">
          Choose your rates, availability and the requests you accept.
        </Heading>
        <Card tint>
          <Badge>Profile preview · Not published</Badge>
          <Copy strong>Build a profile that feels like you.</Copy>
          <Copy>
            Tell customers what you offer, where you work and how you price your
            time.
          </Copy>
          <Action
            title="Edit sample profile"
            onPress={() => go("onboarding")}
          />
        </Card>
        <Row
          title="Booking requests"
          detail="1 fictional example · No work assigned"
          icon="calendar"
          onPress={() => go("Requests")}
        />
        <Row
          title="Set your availability"
          detail="Choose your own working days"
          icon="calendar"
          onPress={() => go("Availability")}
        />
        <Row
          title="Profile and verification"
          detail="Evidence not submitted"
          icon="review"
          onPress={() => go("verification")}
        />
        <Row
          title="Messages"
          detail="Example conversation"
          icon="review"
          onPress={() => go("conversation")}
        />
      </>
    );
  if (route === "Requests")
    return (
      <>
        <Heading
          eyebrow="WORK ON YOUR TERMS"
          title="Requests, not assignments."
        >
          Review the scope before deciding. Declining carries no preview
          penalty.
        </Heading>
        <Row
          title="Sample home-cleaning request"
          detail={`E1 · 3 hours · ${response === "pending" ? "Awaiting your choice" : response + " in this simulation"}`}
          icon="home"
          onPress={() => go("request-detail")}
        />
        <Notice>
          This fictional request was not sent by a customer. Nothing is reserved
          or confirmed.
        </Notice>
      </>
    );
  if (route === "request-detail")
    return (
      <>
        <Heading eyebrow="FICTIONAL REQUEST" title="Is this the right fit?" />
        <Card>
          <Badge>
            {response === "pending"
              ? "Awaiting your choice"
              : `Simulation: ${response}`}
          </Badge>
          <Copy strong>Home cleaning · Sample Customer</Copy>
          <Copy>Monday 11 January 2027 · 09:00 UK time · 3 hours</Copy>
          <Copy>
            E1 outward area. No private address or access instructions.
          </Copy>
          <Copy>
            Example scope: kitchen, bathroom and general cleaning. Supplies and
            scope would be agreed directly.
          </Copy>
        </Card>
        {response === "pending" ? (
          <>
            <Action
              title="Simulate accept"
              onPress={() => setResponse("accepted")}
            />
            <Action
              title="Simulate decline"
              variant="secondary"
              onPress={() => setResponse("declined")}
            />
          </>
        ) : (
          <>
            <Notice>
              No booking was changed. Acceptance in this preview cannot unlock a
              payment or publish availability.
            </Notice>
            <Action
              title="Reset sample response"
              variant="secondary"
              onPress={() => setResponse("pending")}
            />
          </>
        )}
        <Row
          title="Ask a question"
          icon="review"
          onPress={() => go("conversation")}
        />
      </>
    );
  if (route === "Availability")
    return (
      <>
        <Heading eyebrow="YOUR TIME" title="Make space for your work.">
          Choose your own days. There are no required hours or acceptance
          targets.
        </Heading>
        <Card>
          <Copy strong>Weekly pattern · example only</Copy>
          <View style={s.wrap}>
            {[
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ].map((day) => (
              <Choice
                key={day}
                label={day}
                selected={days.includes(day)}
                onPress={() => {
                  setDays(
                    days.includes(day)
                      ? days.filter((x) => x !== day)
                      : [...days, day],
                  );
                  setSaved(false);
                }}
              />
            ))}
          </View>
          <Copy strong>Preferred period · UK time</Copy>
          {["Morning", "Afternoon", "Evening"].map((p) => (
            <Choice
              key={p}
              label={p}
              selected={period === p}
              onPress={() => {
                setPeriod(p);
                setSaved(false);
              }}
            />
          ))}
        </Card>
        <Action
          title="Keep pattern in this preview"
          onPress={() => setSaved(true)}
        />
        {saved && (
          <Notice>
            {days.length
              ? `${days.length} days · ${period}.`
              : "No working days selected."}{" "}
            Kept in this session only. Nothing published.
          </Notice>
        )}
        <Notice>
          Exact slots, holidays, Europe/London daylight-saving handling and
          double-booking prevention need backend work.
        </Notice>
      </>
    );
  if (route === "Earnings")
    return (
      <>
        <Heading eyebrow="YOUR EARNINGS" title="A clear view of your income." />
        <Card tint>
          <Copy strong>No earnings yet</Copy>
          <Copy>
            No payments have been processed. Earnings, deductions and payouts
            will appear after an approved payment integration.
          </Copy>
        </Card>
        <Empty title="No transactions">
          There are no real balances, commissions or payout dates to display.
        </Empty>
        <Row
          title="Payout setup information"
          icon="payments"
          onPress={() => go("payout")}
        />
      </>
    );
  if (route === "payout")
    return (
      <>
        <Heading
          eyebrow="PAYOUT INFORMATION"
          title="Payments need a safe foundation."
        />
        <Card>
          <Badge>Setup unavailable</Badge>
          <Copy>
            Banking and identity details are not collected here. Payout
            onboarding will use the approved provider once the funds flow is
            reviewed.
          </Copy>
          <Copy>No automatic escrow or payout timing is promised.</Copy>
        </Card>
      </>
    );
  if (route === "verification")
    return (
      <>
        <Heading
          eyebrow="PROFILE READINESS"
          title="Clear steps. Honest status."
        />
        <Card>
          <Badge>Not submitted · Preview</Badge>
          {[
            "Identity evidence",
            "Right-to-work review",
            "Relevant checks and insurance",
          ].map((label) => (
            <View key={label}>
              <Copy strong>{label}</Copy>
              <Copy>No evidence supplied or assessed.</Copy>
            </View>
          ))}
        </Card>
        <Notice>
          Requirements and providers need specialist review. Do not upload
          documents; this preview cannot verify anyone.
        </Notice>
        <Row
          title="Review your sample profile"
          icon="profile"
          onPress={() => go("cleaner-profile")}
        />
      </>
    );
  if (route === "cleaner-profile")
    return (
      <>
        <Heading
          eyebrow="YOUR PUBLIC PROFILE"
          title="Show what makes your service yours."
        />
        <Card>
          <Copy strong>Sample Cleaner</Copy>
          <Copy>Home and workplace cleaning · E1 / E2</Copy>
          <Copy>
            Rates and areas are fictional. Nothing is published to customers.
          </Copy>
        </Card>
        <Action title="Edit sample profile" onPress={() => go("onboarding")} />
        <Row
          title="Verification checklist"
          icon="review"
          onPress={() => go("verification")}
        />
      </>
    );
  if (route === "onboarding") return <OnboardingPreview />;
  return null;
}
