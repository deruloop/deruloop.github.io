import RavioloLegalLayout from "./RavioloLegalLayout";

export default function RavioloPrivacy() {
  return (
    <RavioloLegalLayout title="Privacy Policy" updated="December 2026">
      <div className="rounded-2xl border border-[color:var(--rv-border)] bg-[color:var(--rv-muted)] p-5 not-prose">
        <p className="text-sm leading-relaxed text-[color:var(--rv-ink)]/80">
          <strong className="text-[color:var(--rv-ink)]">In short:</strong> Raviolo keeps your data
          on your device by default. No account is required, there are no ads, and no analytics.
          When you use the AI features, the text of your prompt is sent to a third-party AI provider
          to generate a recipe. If you choose to get Raviolo's news by email, your email address is
          kept on our mailing list. Nothing else leaves your device.
        </p>
      </div>

      <h2>1. Overview</h2>
      <p>
        Raviolo is an AI-first meal companion for iPhone (with an Android version on the way). It is
        an independent app developed by Cristiano Calicchia and is currently in beta. This policy
        explains what information the app handles and how. In short: your content stays on your
        device, and the only data that leaves it is what you send to the AI to get a recipe, your
        purchases, and, only if you sign up for it, your email address.
      </p>

      <h2>2. Who we are</h2>
      <p>
        Raviolo is designed and developed by Cristiano Calicchia as an independent project. If you
        have any questions about this policy, you can reach us at{" "}
        <a href="mailto:cristiano@calicchia.dev">cristiano@calicchia.dev</a>.
      </p>

      <h2>3. Information the app handles</h2>
      <ul>
        <li>
          <strong>Your content.</strong> The shopping-list items, saved recipes, and notes you
          create in the app.
        </li>
        <li>
          <strong>AI prompts.</strong> When you use the Inspire / AI features, the text you provide
          (such as ingredients, a mood, or a cuisine) is sent to a third-party AI provider so it can
          generate a recipe for you.
        </li>
        <li>
          <strong>Purchases.</strong> Subscriptions and tips are paid through your app store; we
          never see your payment details. RevenueCat, the service that confirms which purchases are
          active, receives the purchase record and a random identifier created by the app, not your
          name or email.
        </li>
        <li>
          <strong>Email address, only if you give it.</strong> When you sign up for news by email,
          your address and the app's language are stored on our mailing list.
        </li>
      </ul>

      <h2>4. How your data is stored</h2>
      <p>
        By default, your content is stored locally on your device. There is currently no Raviolo
        account and no Raviolo server that holds your data. Optional sign-in for syncing across
        devices is planned; if and when it arrives, this policy will be updated to describe it before
        it is enabled.
      </p>

      <h2>5. AI features</h2>
      <p>
        When you ask Raviolo for inspiration, your prompt is sent over an encrypted (HTTPS)
        connection to a third-party AI provider, which returns a generated recipe. The Inspire chat
        is ephemeral: it resets when you close the app, so nothing from that conversation is kept by
        Raviolo unless you choose to save the recipe. We do not use your prompts to build advertising
        profiles or to track you.
      </p>

      <h2>6. News by email (optional)</h2>
      <p>
        Raviolo offers, once and in Settings under News, to send its news by email: one or two short
        notes a month at most, about new features and launch discounts. Signing up is optional and
        no feature depends on it. If you sign up, your email address and the app's language (for
        example Italian or English) are sent over HTTPS to a small function we run on Supabase,
        which passes them to Kit (kit.com), the service that stores our mailing list and sends the
        emails. Nothing else from the app is sent with them.
      </p>
      <p>
        A confirmation email arrives first, and nothing else is sent until you confirm. Every email
        has a link to unsubscribe in one tap. The address is used only for these emails: it is not
        sold, shared with advertisers, or used to track you. To have it deleted from the list
        altogether, write to{" "}
        <a href="mailto:cristiano@calicchia.dev">cristiano@calicchia.dev</a>.
      </p>

      <h2>7. Information we do NOT collect</h2>
      <p>
        We do not collect your name, phone number, or contacts, and we collect your email address
        only if you sign up for news by email. We do not access your location, and we do not use
        analytics, advertising identifiers, or any form of cross-app or cross-site tracking.
      </p>

      <h2>8. Network and third parties</h2>
      <p>
        The app connects, always over HTTPS, to the AI provider (only when you use the AI features),
        to your app store and RevenueCat (for purchases), and to Supabase and Kit (only when you sign
        up for news by email). Raviolo contains no analytics, advertising, or tracking SDKs.
      </p>

      <h2>9. Data sharing</h2>
      <p>
        We do not sell, rent, or share your personal data. What leaves your device goes only to the
        services named above, for the purpose described: your prompts to the AI provider to
        generate your response, your purchase record to RevenueCat to unlock what you bought, and,
        if you sign up, your email address to Kit to send you the news.
      </p>

      <h2>10. Data retention and deletion</h2>
      <p>
        Your content stays on your device: you can delete individual items in the app, or remove
        everything by uninstalling it. AI prompts are processed to generate a response and are not
        stored by us. An email address stays on the mailing list until you unsubscribe or ask us to
        delete it.
      </p>

      <h2>11. Security</h2>
      <p>
        Your data is protected using your device's built-in protections, and all network connections
        use HTTPS.
      </p>

      <h2>12. Children's privacy</h2>
      <p>
        Raviolo is not directed at children under the age of 13, and we do not knowingly collect any
        information from them.
      </p>

      <h2>13. Your rights</h2>
      <p>
        Depending on where you live, you may have rights over your personal data, such as those
        granted by the GDPR (access, rectification, erasure, portability, and more). Because your
        content lives on your own device, you can exercise these rights over it directly. For your
        email address on the mailing list, write to us and we will act on the request.
      </p>

      <h2>14. Changes to this policy</h2>
      <p>
        Raviolo is evolving, and features such as accounts, sync, or paid tiers will require this
        policy to be revisited. If it changes, we will update the "Last updated" date above and,
        where appropriate, provide notice in the app.
      </p>

      <h2>15. Contact</h2>
      <p>
        If you have any questions about this Privacy Policy, contact us at{" "}
        <a href="mailto:cristiano@calicchia.dev">cristiano@calicchia.dev</a>.
      </p>
    </RavioloLegalLayout>
  );
}
