import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy — MaxForm",
  description: "How MaxForm collects, uses, and protects your data.",
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="July 28, 2026">
      <p>
        This Privacy Policy explains what information MaxForm collects, how we use it, and the choices you have.
        MaxForm handles face scan and other appearance-related data, so we want to be direct about how that data is
        treated.
      </p>

      <h2>1. Information we collect</h2>
      <p>We collect information you provide directly, information from your use of the app, and device data:</p>
      <ul>
        <li>
          <strong>Waitlist information:</strong> the email address you submit when joining our waitlist, plus an
          optional name, phone number, and interest if you choose to provide them, used only to contact you about
          access to the beta
        </li>
        <li>
          <strong>Account information:</strong> the identifiers Apple provides when you use Sign in with Apple
        </li>
        <li>
          <strong>Face scans and photos:</strong> images and derived biometric measurements (such as facial
          landmarks or ratios) used to calculate your Appearance score
        </li>
        <li>
          <strong>Presence and routine data:</strong> self-reported check-ins, habits, and routine completion
        </li>
        <li>
          <strong>Approximate location:</strong> when you join the waitlist, we save the country, region, city and rough
          coordinates our host infers from your connection, so we can open invites by area. We don&apos;t store your IP address.
        </li>
        <li>
          <strong>Usage data:</strong> app interactions, device type, and crash diagnostics, collected via Vercel
          Analytics on our website
        </li>
        <li>
          <strong>Subscription status:</strong> whether you have MaxForm Plus, managed through the App Store
        </li>
      </ul>

      <h2>2. Biometric data</h2>
      <p>
        Face scan images and any biometric measurements derived from them are used only to calculate and improve
        your Appearance score and to power features you explicitly use, such as progress comparisons over time. We
        do not sell biometric data, and we do not use it to identify you across other services or for advertising.
        You can delete your face scans at any time from within the app; deletion removes the underlying images and
        associated measurements from our active systems.
      </p>

      <h2>3. How we use your information</h2>
      <ul>
        <li>To calculate your Form Score and show your progress over time</li>
        <li>To operate features like streaks, routines, rankings, and the AI mentor</li>
        <li>To maintain, secure, and improve the Service</li>
        <li>To communicate with you about your account or the beta</li>
      </ul>

      <h2>4. What we don&apos;t do</h2>
      <p>
        We don&apos;t sell your personal data or biometric data to third parties, and we don&apos;t use your face
        scans for advertising or facial recognition of you elsewhere on the web.
      </p>

      <h2>5. Sensitive content and your wellbeing</h2>
      <p>
        We know appearance and presence tracking touches sensitive territory. We don&apos;t use your face scans,
        scores, or check-ins to infer or label your mental health, and we don&apos;t use this data for advertising.
        Our Terms of Service include a fuller disclaimer about your wellbeing, including crisis-line resources — see{" "}
        <a href="/terms" className="text-primary underline underline-offset-2">
          Section 4 of the Terms
        </a>
        .
      </p>

      <h2>6. Sharing</h2>
      <p>
        We share data with service providers who help us run MaxForm (such as cloud hosting and analytics), under
        agreements that limit their use of your data to providing those services. We may also disclose information
        if required by law.
      </p>

      <h2>7. Rankings and visibility</h2>
      <p>
        Your Form Score, streaks, and profile are private by default. If you opt into rankings or add friends, the
        information you choose to share becomes visible to the people you&apos;ve connected with, per your in-app
        settings.
      </p>

      <h2>8. Data retention</h2>
      <p>
        We retain your data for as long as your account is active. If you delete your account, we delete your
        personal data and face scans within a reasonable period, except where we&apos;re required to retain limited
        records for legal or security purposes.
      </p>

      <h2>9. Your rights</h2>
      <p>
        You can access, export, or delete your data at any time from within the app. Depending on where you live,
        you may have additional rights under laws such as the GDPR or CCPA, including the right to object to certain
        processing. Contact us to exercise these rights.
      </p>

      <h2>10. Children&apos;s privacy</h2>
      <p>
        MaxForm is not intended for children under 13, and we don&apos;t knowingly collect data from them.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy as the Service evolves. We&apos;ll update the &quot;Last updated&quot; date
        above and, for material changes, notify you in the app.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions about this policy or your data? Reach us at{" "}
        <a href="mailto:support@joinmaxform.com" className="text-primary underline underline-offset-2">
          support@joinmaxform.com
        </a>
        .
      </p>
    </LegalPage>
  )
}
