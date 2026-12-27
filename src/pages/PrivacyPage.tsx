const dataUses = [
  {
    term: 'Verification and Onboarding:',
    text: ' To verify your identity, educational credentials, and suitability to act as a Buddy on the Platform.',
  },
  {
    term: 'Service Facilitation:',
    text: ' To create and manage your Buddy profile, display your public profile to users, and facilitate the booking of peer-support sessions.',
  },
  {
    term: 'Payout Processing:',
    text: ' To calculate your earnings and process timely payouts to your designated bank account or UPI ID.',
  },
  {
    term: 'Quality Assurance:',
    text: ' To monitor session quality, evaluate your performance based on user feedback and chat logs, and provide constructive guidance or training.',
  },
  {
    term: 'Platform Safety:',
    text: ' To investigate any complaints, disputes, or violations of our Terms and Conditions, and to ensure a safe environment for both you and the users.',
  },
  {
    term: 'Communication:',
    text: ' To send you important administrative updates, session notifications, policy changes, and support responses.',
  },
]

const buddyObligations = [
  { text: 'Maintain absolute confidentiality regarding any information shared by a user during a session.' },
  { text: 'Never record, screenshot, or externally store any part of a session or a user’s personal data.' },
  {
    text: 'Never use a user’s personal information for any purpose outside the immediate scope of providing peer support on the Platform.',
  },
]

const dataPrincipalRights = [
  {
    term: 'Right to Access Information:',
    text: ' Right to obtain a summary of your personal data being processed and the processing activities undertaken.',
  },
  {
    term: 'Right to Correction and Erasure:',
    text: ' Right to request correction of inaccurate data, completion of incomplete data, or erasure of personal data that is no longer necessary.',
  },
  {
    term: 'Right of Grievance Redressal:',
    text: ' Right to an accessible and timely grievance redressal mechanism regarding your data privacy.',
  },
  {
    term: 'Right to Nominate:',
    text: ' Right to nominate another individual who may exercise your rights in the event of death or incapacity.',
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 md:px-20 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 text-center">PRIVACY POLICY</h1>
        <p className="mb-6">
          {'Welcome to '}
          <strong>Panha™</strong>
          {
            ' — a digital platform owned and operated by Panhacare Emotional Private Limited (“Company”, “we”, “us”, “our”). We are dedicated to providing a safe, confidential, and empathetic online environment.'
          }
        </p>
        <p className="mb-6">
          {'This Privacy Policy is specifically directed at our '}
          <strong>Buddys</strong>
          {
            ' — the trained psychology students and empathetic listeners who provide peer-support sessions on our Platform. It explains how we collect, use, disclose, and protect your personal data when you apply, onboard, and operate as a Buddy on the Panha Platform.'
          }
        </p>
        <p className="mb-6">
          By applying to become a Buddy or using the Platform in your capacity as a Buddy, you agree to the
          collection and processing of your personal information as outlined in this Privacy Policy.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">1. INFORMATION WE COLLECT FROM BUDDYS</h2>
        <p className="mb-6">
          To facilitate your role on the Platform and ensure trust and safety, we collect the following
          categories of information:
        </p>
        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
          1.1 Registration and Onboarding Data
        </h3>
        <p className="mb-6">
          During the application and onboarding process, we collect your full name, mobile number
          (authenticated via OTP), email address, date of birth, educational qualifications, institutional
          affiliation (if applicable), and identity verification documents (such as government-issued ID).
        </p>
        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1.2 Public Profile Information</h3>
        <p className="mb-6">
          To allow users to select you for sessions, we collect and display certain information publicly on
          the Platform. This includes your profile photograph, your designated display name (if different from
          your real name), your bio, areas of empathetic focus, and your availability schedule.
        </p>
        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
          1.3 Financial and Payout Information
        </h3>
        <p className="mb-6">
          To process your payouts and earnings, we collect your bank account details, UPI ID, or other
          relevant payment information. We do not use this information for any purpose other than facilitating
          your payouts.
        </p>
        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1.4 Platform Usage and Session Data</h3>
        <p className="mb-6">
          We collect data related to your interactions on the Platform, including session durations, text chat
          logs with users, user ratings, and feedback. Chat records are retained for safety, quality
          assurance, and dispute resolution purposes.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">2. HOW WE USE YOUR INFORMATION</h2>
        <p className="mb-6">We use the information collected from Buddys for the following purposes:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          {dataUses.map((item) => (
            <li key={item.text}>
              <strong>{item.term}</strong>
              {item.text}
            </li>
          ))}
        </ul>
        <h2 className="text-2xl font-semibold mt-10 mb-4">3. PROFILE VISIBILITY AND DATA SHARING</h2>
        <p className="mb-6">
          <strong>Public Visibility:</strong>
          {
            ' Your profile photograph, display name, bio, and user ratings are visible to all users browsing the Panha Platform. By operating as a Buddy, you consent to this public display.'
          }
          <br />
          <br />
          <strong>Confidential Information:</strong>
          {
            ' Your personal contact details (such as your mobile number, email address, and residential address), financial information, and verification documents are kept strictly confidential. We do '
          }
          <strong>not</strong>
          {' share this information with users or third-party marketers.'}
          <br />
          <br />
          <strong>Legal and Regulatory Authorities:</strong>
          {
            ' We may disclose your personal data to law enforcement or regulatory authorities if required by law, subpoena, or court order, or to protect the rights and safety of Panha, its users, or the public.'
          }
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">4. BUDDY OBLIGATIONS REGARDING USER DATA</h2>
        <p className="mb-6">
          As a Buddy, you will be exposed to sensitive personal information shared by users during sessions.
          You are strictly bound by Panha’s confidentiality agreements and ethical guidelines. You agree to:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          {buddyObligations.map((item) => (
            <li key={item.text}>{item.text}</li>
          ))}
        </ul>
        <p className="mb-6">
          Failure to uphold these obligations may result in immediate termination of your Buddy account and
          potential legal action.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">5. DATA SECURITY AND RETENTION</h2>
        <p className="mb-6">
          We implement robust technical and organizational security measures to protect your personal data
          against unauthorized access, alteration, disclosure, or destruction. We retain your personal data
          for as long as your Buddy account is active, and for a reasonable period thereafter to comply with
          our legal obligations, resolve disputes, and enforce our agreements.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">6. YOUR RIGHTS</h2>
        <p className="mb-6">
          You have the right to access, update, or correct the personal information in your Buddy profile at
          any time. You can delete your account directly through the Panha mobile app. If you are using the
          website, you must request the deletion of your account and personal data by sending an email to
          info@panhacare.com. All deletions are subject to any legal or contractual retention requirements
          that Panha must adhere to.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">
          7. COMPLIANCE WITH THE DIGITAL PERSONAL DATA PROTECTION ACT, 2023 (DPDP ACT)
        </h2>
        <p className="mb-6">
          {'Panhacare Emotional Private Limited strictly complies with the provisions of the '}
          <strong>Digital Personal Data Protection Act, 2023 (“DPDP Act”)</strong>
          {
            ' enacted by the Government of India. As a Data Fiduciary under the DPDP Act, we are committed to processing your digital personal data lawfully, transparently, and with your explicit consent.'
          }
        </p>
        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
          7.1 Consent &amp; Purpose Limitation
        </h3>
        <p className="mb-6">
          Personal data is collected and processed only for specified, lawful, and necessary purposes related
          to providing peer support and emotional wellness services. You retain the right to withdraw your
          consent at any time through our app settings or by writing to our Data Grievance Officer.
        </p>
        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">7.2 Rights of Data Principals</h3>
        <p className="mb-6">
          Under the DPDP Act, 2023, you hold the following statutory rights as a Data Principal:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          {dataPrincipalRights.map((item) => (
            <li key={item.text}>
              <strong>{item.term}</strong>
              {item.text}
            </li>
          ))}
        </ul>
        <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
          7.3 Data Protection &amp; Grievance Officer
        </h3>
        <p className="mb-6">
          {
            'In accordance with the DPDP Act, Panha has designated a Data Grievance Officer. If you have any inquiries, wish to exercise your rights as a Data Principal, or wish to report a privacy concern, please contact our Grievance Officer at: '
          }
          <a href="mailto:info@panhacare.com" className="text-blue-600 underline font-semibold">
            info@panhacare.com
          </a>
          .
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">8. CHANGES TO THIS POLICY</h2>
        <p className="mb-6">
          Panha reserves the right to modify or update this Privacy Policy periodically. We will notify you of
          any material changes through email or announcements on the Platform. Your continued engagement as a
          Buddy after such modifications constitutes your acknowledgment and acceptance of the updated Policy.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">9. CONTACT US</h2>
        <p className="mb-6">
          If you have any questions, concerns, or requests regarding this Privacy Policy or how your data is
          handled, please reach out to our support team:
          <br />
          <br />
          <strong>PANHACARE EMOTIONAL PRIVATE LIMITED</strong>
          <br />
          <br />
          <strong>Email:</strong>{' '}
          <a href="mailto:info@panhacare.com" className="text-blue-600 underline">
            info@panhacare.com
          </a>{' '}
          <br />
          <strong>Website:</strong>{' '}
          <a href="https://panhacare.com/" className="text-blue-600 underline">
            Panhacare.com
          </a>{' '}
          <br />
        </p>
        <p className="text-gray-500 text-sm mt-10 text-center">
          © 2026 Panha™ | Panhacare Emotional Private Limited. All Rights Reserved.
        </p>
      </div>
    </div>
  )
}
