import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { Action } from "../onboarding/Primitives";
import type { ProductRoute } from "../product-navigation";
import { profiles, sampleSlots, money, type SampleProfile } from "./fixtures";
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
export type CustomerDraft = {
  profile: SampleProfile;
  service: string;
  slot: string;
  hours: number;
  sent: boolean;
};
export function CustomerScreens({
  route,
  go,
  draft,
  setDraft,
  saved,
  toggleSaved,
}: {
  route: ProductRoute;
  go: (route: ProductRoute) => void;
  draft: CustomerDraft;
  setDraft: (draft: CustomerDraft) => void;
  saved: string[];
  toggleSaved: (id: string) => void;
}) {
  const [filter, setFilter] = useState("All");
  const [area, setArea] = useState("");
  const [bookingFilter, setBookingFilter] = useState("Upcoming");
  const { profile } = draft;
  const select = (p: SampleProfile) => {
    setDraft({ ...draft, profile: p, sent: false });
    go("profile");
  };
  const profileCards = (list: readonly SampleProfile[]) =>
    list.map((p) => (
      <Card key={p.id}>
        <View style={s.wrap}>
          <View style={s.avatar}>
            <Copy strong>{p.initials}</Copy>
          </View>
          <View style={s.flex}>
            <Copy strong>{p.name}</Copy>
            <Copy>
              {p.service} · {p.areas}
            </Copy>
          </View>
        </View>
        <Copy>{p.headline}</Copy>
        <Text style={s.price}>
          {money(p.rate)} <Text style={s.small}>/ hour · example rate</Text>
        </Text>
        <Action
          title={`View ${p.name}`}
          onPress={() => select(p)}
          variant="secondary"
        />
      </Card>
    ));
  if (route === "Discover") {
    const visible = profiles.filter(
      (p) =>
        (filter === "All" || p.service === filter) &&
        (!area.trim() ||
          p.areas.toLowerCase().includes(area.trim().toLowerCase())),
    );
    return (
      <>
        <Heading eyebrow="CUSTOMER SPACE" title="A cleaner space starts here.">
          Choose who works for you, at a rate that works for them.
        </Heading>
        <Card tint>
          <Copy strong>Where do you need a clean?</Copy>
          <TextInput
            accessibilityLabel="Filter sample areas"
            value={area}
            onChangeText={setArea}
            style={s.input}
            placeholder="Try E1 or SW1 (sample areas)"
            placeholderTextColor="#526879"
            autoCapitalize="characters"
          />
          <View style={s.wrap}>
            {["All", "Home cleaning", "Workplace cleaning"].map((x) => (
              <Choice
                key={x}
                label={x}
                selected={filter === x}
                onPress={() => setFilter(x)}
              />
            ))}
          </View>
        </Card>
        <Notice>
          Offline design samples. No profile is verified or available for
          booking.
        </Notice>
        <Copy strong>{visible.length} sample cleaners</Copy>
        {profileCards(visible)}
        {!visible.length && (
          <Empty title="No examples in this area">
            Clear the filter or try E1. Live coverage will come later.
          </Empty>
        )}
        <Row
          title="Saved cleaners"
          detail={`${saved.length} saved in this session`}
          icon="profile"
          onPress={() => go("saved")}
        />
        <Row
          title="API discovery preview"
          detail="Existing connected search and error states"
          icon="search"
          onPress={() => go("api")}
        />
      </>
    );
  }
  if (route === "saved")
    return (
      <>
        <Heading eyebrow="YOUR SHORTLIST" title="Saved cleaners">
          Keep your choices together. Cleared when you leave this workspace.
        </Heading>
        {profileCards(profiles.filter((p) => saved.includes(p.id)))}
        {!saved.length && (
          <Empty title="Your shortlist is ready">
            Open a sample profile and save it to see it here.
          </Empty>
        )}
      </>
    );
  if (route === "profile")
    return (
      <>
        <Heading eyebrow="SAMPLE CLEANER PROFILE" title={profile.name}>
          {profile.headline}
        </Heading>
        <Card tint>
          <Badge>Fictional · Not verified</Badge>
          <Copy strong>{profile.service}</Copy>
          <Copy>{profile.areas} · Example service areas</Copy>
          <Text style={s.price}>{money(profile.rate)} / hour</Text>
          <Copy>
            Rate chosen by this fictional cleaner. Final scope and price would
            need agreement.
          </Copy>
        </Card>
        <Card>
          <Copy strong>Meet your cleaner</Copy>
          <Copy>{profile.about}</Copy>
          <Copy strong>What we can plan together</Copy>
          <Copy>
            Rooms, priorities, cleaning supplies and access arrangements. No
            home address is collected in this preview.
          </Copy>
        </Card>
        <Action
          title={
            saved.includes(profile.id) ? "Remove from saved" : "Save cleaner"
          }
          variant="secondary"
          onPress={() => toggleSaved(profile.id)}
        />
        <Action title="Plan a sample request" onPress={() => go("request")} />
        <Notice>
          Availability, reviews and vetting evidence are not live. No ratings
          are fabricated.
        </Notice>
      </>
    );
  if (route === "request")
    return (
      <>
        <Heading
          eyebrow="1 / 2 · REQUEST DETAILS"
          title="Make room for a fresh start."
        >
          Plan a fictional request with {profile.name}. Nothing is sent.
        </Heading>
        <Card>
          <Copy strong>Cleaning type</Copy>
          {["Home cleaning", "Workplace cleaning"].map((x) => (
            <Choice
              key={x}
              label={x}
              selected={draft.service === x}
              onPress={() => setDraft({ ...draft, service: x })}
            />
          ))}
          <Copy strong>Example dates · January 2027 · UK time</Copy>
          {sampleSlots.map((x) => (
            <Choice
              key={x}
              label={x}
              selected={draft.slot === x}
              onPress={() => setDraft({ ...draft, slot: x })}
            />
          ))}
          <Copy strong>Duration</Copy>
          <View style={s.wrap}>
            {[2, 3, 4].map((n) => (
              <Choice
                key={n}
                label={`${n} hours`}
                selected={draft.hours === n}
                onPress={() => setDraft({ ...draft, hours: n })}
              />
            ))}
          </View>
        </Card>
        <Notice>
          Example slots only, not the cleaner’s real availability. Address and
          access details will require protected storage later.
        </Notice>
        <Action title="Review sample request" onPress={() => go("review")} />
      </>
    );
  if (route === "review")
    return (
      <>
        <Heading
          eyebrow="2 / 2 · REVIEW"
          title="Your choice, clearly laid out."
        />
        <Card>
          <Copy strong>
            {profile.name} · {draft.service}
          </Copy>
          <Copy>
            {draft.slot} · {draft.hours} hours
          </Copy>
          <View style={s.rule} />
          <Copy>
            {draft.hours} hours × {money(profile.rate)}
          </Copy>
          <Text style={s.price}>{money(profile.rate * draft.hours)}</Text>
          <Copy>
            Illustrative cleaning subtotal only. Fees, tax and cancellation
            terms are not approved or calculated.
          </Copy>
        </Card>
        <Notice>
          The cleaner would choose whether to accept. This preview creates no
          booking and takes no payment.
        </Notice>
        <Action
          title="Simulate request sent"
          onPress={() => {
            setDraft({ ...draft, sent: true });
            go("sent");
          }}
        />
        <Action
          title="Edit details"
          variant="secondary"
          onPress={() => go("request")}
        />
      </>
    );
  if (route === "sent")
    return (
      <>
        <Heading eyebrow="SIMULATION ONLY" title="A request, not a commitment.">
          This is how a request acknowledgement could look.
        </Heading>
        <Card tint>
          <Badge>Sample · Awaiting response</Badge>
          <Copy strong>{profile.name}</Copy>
          <Copy>{draft.slot}</Copy>
          <Copy>
            A cleaner can accept or decline voluntarily. No request has been
            delivered.
          </Copy>
        </Card>
        <Action title="View sample booking" onPress={() => go("booking")} />
        <Action
          title="Back to discovery"
          variant="secondary"
          onPress={() => go("Discover")}
        />
      </>
    );
  if (route === "Bookings")
    return (
      <>
        <Heading eyebrow="YOUR PLANS" title="Cleaning, organised.">
          Requests, upcoming visits and completed cleans in one place.
        </Heading>
        <View style={s.wrap}>
          {["Upcoming", "Past", "Cancelled"].map((x) => (
            <Choice
              key={x}
              label={x}
              selected={bookingFilter === x}
              onPress={() => setBookingFilter(x)}
            />
          ))}
        </View>
        {bookingFilter === "Upcoming" ? (
          <>
            <Row
              title={draft.sent ? "Your sample request" : "Example booking"}
              detail={`${profile.name} · Awaiting response · Sample`}
              icon="calendar"
              onPress={() => go("booking")}
            />
            <Notice>
              No confirmed bookings exist. This record demonstrates the layout.
            </Notice>
          </>
        ) : (
          <Empty title={`No ${bookingFilter.toLowerCase()} bookings`}>
            Your real booking history will appear here once bookings are
            enabled.
          </Empty>
        )}
      </>
    );
  if (route === "booking")
    return (
      <>
        <Heading
          eyebrow="SAMPLE REQUEST · CC-DEMO-01"
          title="Every detail, in one place."
        />
        <Card>
          <Badge>Awaiting response · Simulation</Badge>
          <Copy strong>{profile.name}</Copy>
          <Copy>
            {draft.service} · {draft.slot} · {draft.hours} hours
          </Copy>
          <Copy>Location: sample outward area only. No address stored.</Copy>
          <Copy strong>Request · Cleaner response · Payment · Visit</Copy>
          <Copy>
            This example is at the request stage. It cannot advance to payment.
          </Copy>
        </Card>
        <Row
          title="Conversation preview"
          icon="review"
          onPress={() => go("conversation")}
        />
        <Row
          title="Payment information"
          icon="payments"
          onPress={() => go("payment")}
        />
        <Row
          title="Review screen preview"
          detail="For completed visits later"
          icon="sparkle"
          onPress={() => go("feedback")}
        />
        <Row
          title="Change or cancel information"
          icon="calendar"
          onPress={() => go("changes")}
        />
        <Row
          title="Visit completion preview"
          icon="review"
          onPress={() => go("completion")}
        />
        <Row
          title="Receipt information"
          icon="payments"
          onPress={() => go("receipt")}
        />
        <Row
          title="Get help with a booking"
          icon="info"
          onPress={() => go("support")}
        />
      </>
    );
  if (route === "changes")
    return (
      <>
        <Heading eyebrow="BOOKING OPTIONS" title="Plans can change." />
        <Card>
          <Copy strong>Rescheduling or cancellation</Copy>
          <Copy>
            A real booking would show its agreed terms and any applicable cost
            before confirmation. Those terms need review and are not invented
            here.
          </Copy>
          <Badge>No booking changed</Badge>
        </Card>
        <Row
          title="Discuss a different time"
          icon="calendar"
          onPress={() => go("conversation")}
        />
        <Row
          title="Ask about cancellation"
          icon="info"
          onPress={() => go("support")}
        />
      </>
    );
  if (route === "completion")
    return (
      <>
        <Heading eyebrow="AFTER THE VISIT" title="Check in on the clean." />
        <Card>
          <Badge>Visit not delivered</Badge>
          <Copy>
            After an agreed visit, both parties would be able to confirm
            delivery or raise a concern. This sample request has not reached
            that stage.
          </Copy>
          <Copy>
            No work completion, payout or review eligibility is recorded.
          </Copy>
        </Card>
        <Row
          title="Raise a concern"
          icon="info"
          onPress={() => go("support")}
        />
        <Row
          title="Review screen preview"
          icon="sparkle"
          onPress={() => go("feedback")}
        />
      </>
    );
  if (route === "receipt")
    return (
      <>
        <Heading eyebrow="PAYMENT RECORD" title="A record you can rely on." />
        <Empty title="No receipt available">
          No payment has been made. A provider reference, agreed price, fees and
          payment status would appear here after a real transaction.
        </Empty>
        <Notice>
          No invoice, tax amount or financial document is fabricated.
        </Notice>
      </>
    );
  if (route === "payment")
    return (
      <>
        <Heading eyebrow="PAYMENT PREVIEW" title="Clear costs. No surprises." />
        <Card>
          <Badge>Not payable</Badge>
          <Copy strong>Payment is not enabled</Copy>
          <Copy>
            A real request must first be accepted by the chosen cleaner. An
            approved payment flow and confirmed price are required before
            checkout.
          </Copy>
          <Copy>
            No card details, bank details or payment authorisation are
            collected.
          </Copy>
        </Card>
        <Row title="Payment questions" icon="info" onPress={() => go("help")} />
      </>
    );
  if (route === "feedback")
    return (
      <>
        <Heading eyebrow="AFTER YOUR CLEAN" title="Room for honest feedback." />
        <Card>
          <Copy strong>Reviews follow completed visits</Copy>
          <Copy>
            The future review flow will let both parties share their experience.
            There are no completed visits in this preview.
          </Copy>
          <Badge>Submission unavailable</Badge>
          <Copy>No ratings-driven penalties or automatic bans.</Copy>
        </Card>
      </>
    );
  if (route === "places")
    return (
      <>
        <Heading eyebrow="YOUR PLACES" title="Homes and workplaces." />
        <Empty title="No saved addresses">
          Address storage is not connected. We will request only the location
          details needed for an agreed booking.
        </Empty>
        <Notice>
          Do not enter real addresses or access instructions into design
          previews.
        </Notice>
      </>
    );
  return null;
}
