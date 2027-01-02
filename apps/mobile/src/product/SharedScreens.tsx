import { useState } from "react";
import { Switch, View } from "react-native";
import type { PreviewRole } from "../account-preview";
import type { ProductRoute } from "../product-navigation";
import { Action } from "../onboarding/Primitives";
import { Badge, Card, Choice, Copy, Heading, Notice, Row, s } from "./UI";
export function SharedScreens({
  route,
  role,
  go,
  onExit,
}: {
  route: ProductRoute;
  role: PreviewRole;
  go: (route: ProductRoute) => void;
  onExit: () => void;
}) {
  const [reply, setReply] = useState(false);
  const [alerts, setAlerts] = useState(false);
  const [topic, setTopic] = useState("Booking question");
  const [ticket, setTicket] = useState(false);
  if (route === "Account")
    return (
      <>
        <Heading
          eyebrow={`${role.toUpperCase()} ACCOUNT`}
          title="Your space, your preferences."
        />
        <Card tint>
          <Copy strong>
            {role === "customer" ? "Sample Customer" : "Sample Cleaner"}
          </Copy>
          <Badge>Fictional account · Session only</Badge>
          <Copy>Nothing entered in this preview creates an account.</Copy>
        </Card>
        {role === "customer" ? (
          <>
            <Row
              title="Saved cleaners"
              icon="profile"
              onPress={() => go("saved")}
            />
            <Row
              title="Homes and workplaces"
              icon="home"
              onPress={() => go("places")}
            />
          </>
        ) : (
          <>
            <Row
              title="My cleaner profile"
              icon="profile"
              onPress={() => go("cleaner-profile")}
            />
            <Row
              title="Verification checklist"
              icon="review"
              onPress={() => go("verification")}
            />
          </>
        )}
        <Row
          title="Notifications"
          icon="info"
          onPress={() => go("notifications")}
        />
        <Row
          title="Preferences and privacy"
          icon="settings"
          onPress={() => go("settings")}
        />
        <Row title="Help centre" icon="info" onPress={() => go("help")} />
        <Action
          title="Leave this preview"
          variant="secondary"
          onPress={onExit}
        />
      </>
    );
  if (route === "Inbox")
    return (
      <>
        <Heading
          eyebrow="YOUR CONVERSATIONS"
          title="Good cleaning starts with a conversation."
        />
        <Row
          title="Sample conversation"
          detail="Planning the clean · Example messages"
          icon="review"
          onPress={() => go("conversation")}
        />
        <Notice>Messages are fictional and are never delivered.</Notice>
      </>
    );
  if (route === "conversation")
    return (
      <>
        <Heading
          eyebrow="EXAMPLE CONVERSATION"
          title="Plan the details together."
        />
        <Badge>Sample chat · Not connected</Badge>
        <Card>
          <Copy strong>Sample Customer</Copy>
          <Copy>Could we prioritise the kitchen and bathroom?</Copy>
        </Card>
        <Card tint>
          <Copy strong>Sample Cleaner</Copy>
          <Copy>
            We can discuss the scope and supplies before agreeing a booking.
          </Copy>
        </Card>
        {reply && (
          <Card tint>
            <Copy strong>Your sample reply</Copy>
            <Copy>Thanks, let’s confirm the priorities before booking.</Copy>
            <Badge>Preview only · Not delivered</Badge>
          </Card>
        )}
        <Action title="Add a sample reply" onPress={() => setReply(true)} />
        <Notice>
          Only a fixed example reply is available. Real messages, contact
          details and private addresses must wait for access controls.
        </Notice>
        <Row
          title="Report a concern"
          icon="info"
          onPress={() => go("support")}
        />
      </>
    );
  if (route === "notifications")
    return (
      <>
        <Heading eyebrow="UPDATES" title="The things you need to know." />
        <Row
          title="Your preview is ready"
          detail="Explore the screens. No real booking notifications."
          icon="sparkle"
          onPress={() => go("Account")}
        />
        <Row
          title="Notification preferences"
          icon="settings"
          onPress={() => go("settings")}
        />
      </>
    );
  if (route === "settings")
    return (
      <>
        <Heading eyebrow="PREFERENCES" title="Make CleanCall work for you." />
        <Card>
          <View style={s.wrap}>
            <View style={s.flex}>
              <Copy strong>Booking updates</Copy>
              <Copy>Preview toggle only; no notifications are sent.</Copy>
            </View>
            <Switch
              accessibilityLabel="Preview booking updates"
              value={alerts}
              onValueChange={setAlerts}
              trackColor={{ false: "#DCE7EB", true: "#00C2C2" }}
              thumbColor="#0E3B66"
            />
          </View>
        </Card>
        <Card>
          <Copy strong>Privacy and your data</Copy>
          <Copy>
            This preview has no real account or stored profile. Export and
            deletion controls will be added with authenticated accounts and
            approved retention rules.
          </Copy>
          <Badge>No live account to manage</Badge>
        </Card>
        <Notice>
          Preferences reset when the workspace closes. Legal notices are
          awaiting review; this is not a privacy policy.
        </Notice>
      </>
    );
  if (route === "help")
    return (
      <>
        <Heading
          eyebrow="HELP CENTRE"
          title="A little clarity goes a long way."
        />
        {[
          [
            "How do bookings work?",
            "A customer chooses a cleaner and sends a request. The cleaner decides whether to accept. Payment follows through an approved flow.",
          ],
          [
            "Who sets the price?",
            "Independent cleaners choose their rates. Customers review the agreed scope and price before committing.",
          ],
          [
            "Is anyone verified here?",
            "No. Every profile in this preview is fictional and no evidence has been assessed.",
          ],
        ].map(([q, a]) => (
          <Card key={q}>
            <Copy strong>{q}</Copy>
            <Copy>{a}</Copy>
          </Card>
        ))}
        <Row
          title="Contact support preview"
          icon="info"
          onPress={() => go("support")}
        />
      </>
    );
  if (route === "support")
    return (
      <>
        <Heading
          eyebrow="SUPPORT PREVIEW"
          title="Let’s find the right next step."
        />
        <Card>
          <Copy strong>Choose an example topic</Copy>
          {[
            "Booking question",
            "Payment question",
            "Safety or conduct concern",
          ].map((x) => (
            <Choice
              key={x}
              label={x}
              selected={topic === x}
              onPress={() => {
                setTopic(x);
                setTicket(false);
              }}
            />
          ))}
        </Card>
        <Action
          title="Preview support acknowledgement"
          onPress={() => setTicket(true)}
        />
        {ticket && (
          <Card tint>
            <Copy strong>Example acknowledgement</Copy>
            <Copy>
              {topic} · A future support team would review this request.
            </Copy>
            <Badge>Not submitted · No ticket created</Badge>
          </Card>
        )}
        <Notice>
          This is not a monitored support channel. No free-text report or
          personal information is collected.
        </Notice>
      </>
    );
  return null;
}
