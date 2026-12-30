import { LegalPage, LegalSection } from "@/components/marketing/LegalPage";

export const metadata = {
  title: "Privacy Policy | Madison 4",
  description: "How Madison Four collects, uses, and protects your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage label="Legal" title="Privacy Policy" updated="December 30, 2026">
      <LegalSection heading="Who we are">
        <p>
          Madison Four (&ldquo;we,&rdquo; &ldquo;us&rdquo;) sets up
          AI systems for consumer brands and builds websites. This policy describes how we handle information
          collected through madisonfour.com and in the course of providing our
          services. Questions are welcome at{" "}
          <a className="text-[#3D5AFE] underline" href="mailto:hello@madisonfour.com">
            hello@madisonfour.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="What we collect">
        <p>
          <strong>Consultation requests.</strong> When you send us a request
          form, we receive the details you provide: your name, business,
          number of locations, email address, and message.
        </p>
        <p>
          <strong>Systems audit requests.</strong> When you ask to book a
          systems audit, we receive your work email and your description of
          the task. If you pick a time, our scheduling provider also collects
          your name and the time you chose.
        </p>
        <p>
          <strong>Correspondence.</strong> If you email us, we keep the
          correspondence and your contact details to respond and maintain the
          relationship.
        </p>
        <p>
          <strong>Technical basics.</strong> Our hosting provider records
          standard server logs (IP address, browser type, pages requested) to
          operate and secure the site. We do not run advertising trackers on
          this site.
        </p>
      </LegalSection>

      <LegalSection heading="Photo requests">
        <p>
          When you use our photo request page, we receive the products, colours,
          links, notes, number of photos and any ideas you approve. Each
          request is linked to your Claude account. If you add pictures or
          screenshots, Claude, an AI service from Anthropic, uses them to
          describe the style you want. We don&rsquo;t save those pictures. We do
          save the request, which can include a short description of the style.
          We use it only to plan and produce your photos.
        </p>
      </LegalSection>

      <LegalSection heading="Pinterest">
        <p>
          If you share a Pinterest link or screenshots, we use them only as a
          style reference. We never ask for your Pinterest password.
        </p>
        <p>
          If you ask Claude to look through a board in your own browser, it is
          told only to look, and not to save, download or change anything. We
          don&rsquo;t keep its notes, apart from the short style description
          that can be part of your request.
        </p>
        <p>
          If we offer a Pinterest connection and you choose to use it, you sign
          in on Pinterest and approve read-only access to your boards and Pins.
          We show you the board you choose and, when you ask, send selected Pin
          images to Anthropic to describe their style. We don&rsquo;t store your
          Pins, images or board details. We keep Pinterest&rsquo;s access token
          encrypted, only for your session, and delete it when you disconnect or
          the session ends.
        </p>
        <p>
          If you connect Pinterest through Claude instead, Claude holds that
          access in encrypted form for up to 30 days, and we keep no copy. The
          Pins Claude looks at become part of your own Claude conversation,
          under your Claude account&rsquo;s settings. To end access, remove the
          connector in Claude and remove Madison 4 in your Pinterest settings.
        </p>
        <p>
          We don&rsquo;t sell Pinterest data, use it for advertising, or use it
          to train AI models. You can disconnect at any time in the app or in
          your Pinterest settings. To have related information deleted, email{" "}
          <a className="text-[#3D5AFE] underline" href="mailto:hello@madisonfour.com">
            hello@madisonfour.com
          </a>
          . We complete these requests within 30 days.
        </p>
      </LegalSection>

      <LegalSection heading="How we use it">
        <p>
          To respond to your inquiry, provide and improve our services,
          maintain client relationships, and meet legal obligations. We do not
          sell your personal information, and we do not share it with third
          parties for their own marketing.
        </p>
      </LegalSection>

      <LegalSection heading="Service providers">
        <p>
          We rely on a small set of processors to run our business: Netlify
          (website hosting and form handling), Cal.com (scheduling), Google
          (email, calendar, and site analytics), Anthropic (AI processing and
          photo request storage), Higgsfield (AI image generation) and GitHub
          (project files and requests).
          Each processes data on our behalf under its own security and privacy
          commitments.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          The public site uses no advertising or cross-site tracking cookies.
          Our client platform uses functional cookies strictly to
          operate the product, such as keeping you signed in.
        </p>
      </LegalSection>

      <LegalSection heading="Retention and your choices">
        <p>
          We keep inquiry and client information for as long as needed to serve
          you and meet our obligations, then delete it. You may request a copy
          of the personal information we hold about you, or ask us to correct
          or delete it, by emailing{" "}
          <a className="text-[#3D5AFE] underline" href="mailto:hello@madisonfour.com">
            hello@madisonfour.com
          </a>
          . We respond to every request.
        </p>
      </LegalSection>

      <LegalSection heading="Children">
        <p>
          Our site and services are for businesses and are not directed to
          children under 13. We do not knowingly collect information from
          children.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>
          If this policy changes, we will post the updated version here with a
          new &ldquo;last updated&rdquo; date. Material changes affecting
          existing clients will be communicated directly.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
