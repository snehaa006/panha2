import { Opening, Page, Section, To } from '@/site/blocks'
import { InquiryForm } from '@/site/forms'

export default function ContactPage() {
  return (
    <Page>
      <Opening art="call" title="Get in Touch" />
      <Section>
        <div className="b-contact">
          <div>
            <h2>Other ways to connect</h2>
            <ul>
              <li>
                <h3>Have a query?</h3>
                <p>Reach out to our support team for any questions or assistance.</p>
                <To href="mailto:support@panhacare.com">support@panhacare.com</To>
              </li>
              <li>
                <h3>Partner with us</h3>
                <p>Want to connect with us or be a part of Panha? We'd love to hear from you.</p>
                <To href="mailto:support@panhacare.com">support@panhacare.com</To>
              </li>
              <li>
                <h3>Registered HQ</h3>
                <p>New Delhi, India (100% Online Platform). Available nationwide via audio, video & chat.</p>
                <To href="https://maps.app.goo.gl/a6armn3R1QegGba4A">View on Google Maps</To>
              </li>
            </ul>
          </div>
          <InquiryForm />
        </div>
      </Section>
    </Page>
  )
}
