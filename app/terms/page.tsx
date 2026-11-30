import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Terms of Service — MaxForm",
  description: "The terms that govern your use of MaxForm.",
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="July 28, 2026">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use of MaxForm, including our website,
        iOS application, and any related services (collectively, the &quot;Service&quot;). By creating an account or
        using the Service, you agree to these Terms. If you don&apos;t agree, don&apos;t use the Service.
      </p>

      <h2>1. Eligibility</h2>
      <p>
        You must be at least 13 years old to use MaxForm. If you are under 18, you confirm you have a parent or
        guardian&apos;s permission to use the Service.
      </p>

      <h2>2. Your account</h2>
      <p>
        You sign in using Sign in with Apple. You&apos;re responsible for activity that happens under your account
        and for keeping your device and Apple ID secure. Let us know right away if you suspect unauthorized use.
      </p>

      <h2>3. The Service</h2>
      <p>
        MaxForm gives you a trackable score across Appearance and Presence, based on a face scan, self-reported
        check-ins, and other inputs you provide. MaxForm is a self-improvement and tracking tool. It does not provide
        medical, psychological, dermatological, or other health advice, and it is not a substitute for professional
        care. Your Form Score is directional and subjective by nature — treat it as feedback, not a diagnosis.
      </p>

      <h2>4. Your wellbeing</h2>
      <p>
        Tracking and comparing your appearance can affect some people&apos;s mood, self-esteem, or body image,
        especially with repeated use. MaxForm is not a mental health service, and your Form Score, streaks, and
        rankings are not a measure of your worth. You&apos;re responsible for deciding whether and how to use
        features like scanning, comparisons, and rankings, and you can hide your score, disable comparisons, or
        delete your account at any time in Settings.
      </p>
      <p>
        If using MaxForm — or anything else — is affecting your mental health, please stop and reach out for
        support. In the U.S., you can call or text 988 (the Suicide &amp; Crisis Lifeline) at any time. Outside the
        U.S., the International Association for Suicide Prevention maintains a directory of crisis centers at{" "}
        <a
          href="https://www.iasp.info/resources/Crisis_Centres/"
          className="text-primary underline underline-offset-2"
        >
          iasp.info/resources/Crisis_Centres
        </a>
        .
      </p>
      <p>
        To the fullest extent permitted by law, MaxForm, its founders, employees, and contractors are not liable for
        emotional distress, anxiety, depression, self-harm, or other psychological or physical harm alleged to
        result from your use of, or inability to use, the Service, including harm you attribute to your Form Score,
        rankings, comparisons, or content shown to you. This limitation does not extend to harm caused by our gross
        negligence, willful misconduct, or violation of applicable law.
      </p>

      <h2>5. Beta access</h2>
      <p>
        MaxForm is currently available by invitation only, distributed through Apple TestFlight as a beta. Beta builds may be unstable, may change
        without notice, and may stop working when a build expires or beta access ends. Features described on our
        website may change before general release.
      </p>

      <h2>6. Subscriptions — MaxForm Plus</h2>
      <p>
        MaxForm Plus is an optional paid subscription that unlocks additional features. Subscriptions are billed
        through the Apple App Store and are subject to Apple&apos;s payment terms. Pricing, billing cycle,
        cancellation, and refund requests for subscriptions are handled through your Apple ID account settings.
      </p>

      <h2>7. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Upload photos or content that aren&apos;t of you, or that you don&apos;t have the right to share</li>
        <li>Use the Service to harass, impersonate, or misrepresent yourself to others</li>
        <li>Attempt to reverse engineer, scrape, or interfere with the Service or its scoring systems</li>
        <li>Use the Service in any way that violates applicable law</li>
      </ul>

      <h2>8. Content you provide</h2>
      <p>
        You retain ownership of the photos, scans, and other content you submit. You grant MaxForm a limited license
        to use that content solely to operate, maintain, and improve the Service for you, as described in our{" "}
        <a href="/privacy" className="text-primary underline underline-offset-2">
          Privacy Policy
        </a>
        .
      </p>

      <h2>9. Rankings and social features</h2>
      <p>
        Rankings, streaks, and comparisons with friends are based on the data you and other users choose to share.
        You can control visibility of your profile and score in the app&apos;s settings.
      </p>

      <h2>10. Termination</h2>
      <p>
        You can stop using MaxForm and delete your account at any time from within the app. We may suspend or
        terminate access if you violate these Terms or misuse the Service.
      </p>

      <h2>11. Disclaimers and limitation of liability</h2>
      <p>
        The Service is provided &quot;as is&quot; without warranties of any kind. To the fullest extent permitted by
        law, MaxForm is not liable for indirect, incidental, or consequential damages arising from your use of the
        Service, including decisions you make based on your Form Score. See Section 4 for our specific disclaimer
        regarding emotional and psychological harm.
      </p>

      <h2>12. Changes to these Terms</h2>
      <p>
        We may update these Terms as the Service evolves. If we make material changes, we&apos;ll update the
        &quot;Last updated&quot; date above and, where appropriate, notify you in the app.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about these Terms? Reach us at{" "}
        <a href="mailto:support@joinmaxform.com" className="text-primary underline underline-offset-2">
          support@joinmaxform.com
        </a>
        .
      </p>
    </LegalPage>
  )
}
