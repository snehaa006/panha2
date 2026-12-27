const prohibitedConduct = [
  {
    text: 'You shall not upload, post, or transmit any content that is obscene, defamatory, offensive, or otherwise inappropriate.',
  },
  {
    text: 'You shall not request, share, or solicit personal contact details from Buddys or other users outside the platform.',
  },
  {
    text: 'You shall not use the website for unlawful, commercial, or harmful activities, including spamming or distributing malicious software.',
  },
  {
    text: 'You shall not attempt to hack, reverse-engineer, disrupt, or damage any part of the website or its infrastructure.',
  },
]

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 md:px-20 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 text-center">TERMS AND CONDITIONS</h1>
        <p className="mb-6">
          {'Welcome to '}
          <strong>Panha™</strong>
          {
            ' — a digital platform owned and operated by Panhacare Emotional Private Limited (“Company”, “we”, “us”, “our”). We are dedicated to providing a safe, confidential, and empathetic online environment that promotes emotional well-being through accessible support and meaningful peer connection.'
          }
        </p>
        <p className="mb-6">
          These Terms and Conditions (“Terms”) govern your access to and use of our website, mobile
          application, and related services (the “Platform”). By using our Platform or clicking “I ACCEPT,”
          you agree to be bound by these Terms and our Privacy Policy.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">ABOUT PANHA</h2>
        <p className="mb-6">
          {'The Panha website '}
          <a href="https://www.panhacare.com/" className="text-blue-600 underline">
            (www.panhacare.com)
          </a>
          {
            ' serves as an informational and interactive platform that allows users to explore our services, learn about our mission, and, where applicable, book peer-support sessions through trained psychology students (“Buddys”). These Terms govern your use of all pages, features, and materials hosted under the Panha domain. Accessing or browsing the website constitutes your acceptance of these Terms. Panhacare Emotional Private Limited reserves the unrestricted right to modify, amend, suspend, or terminate any part of this website or these Terms at any time, with or without prior notice. Continued use of the site after modifications implies acceptance of the updated Terms. The website is intended for personal, lawful, and non-commercial use only. Any form of automated access, misuse, or attempt to interfere with the normal functioning of the website shall be considered a violation of these Terms.'
          }
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">ELIGIBILITY</h2>
        <p className="mb-6">
          Access to the Panha website is restricted to individuals who are 18 years of age or older and
          legally competent to enter into binding contracts under applicable Indian law. Users under the age
          of 18 may access publicly available resources (such as guides or articles) under parental or
          guardian supervision but are not permitted to register, communicate with Buddys, or book any paid
          sessions. The website is primarily intended for users located in India. If you access the site from
          another jurisdiction, you are responsible for compliance with local laws and regulations, if
          applicable.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">NATURE OF SERVICES</h2>
        <p className="mb-6">
          <strong>3.1</strong>
          {
            ' The Panha website provides access to information, resources, and connections to trained psychology students (“Buddys”) who offer empathetic listening and emotional support sessions.'
          }
          <br />
          <br />
          <strong>3.2</strong>
          {
            ' The website and its content are strictly for informational and educational purposes. Neither the website nor its representatives provide any form of clinical diagnosis, psychological therapy, or medical treatment.'
          }
          <br />
          <br />
          <strong>3.3</strong>
          {
            ' Users are expressly advised that Buddys are not licensed mental health professionals. They are psychology students trained in empathetic listening and peer support methodologies.'
          }
          <br />
          <br />
          <strong>3.4</strong>
          {
            ' The content published on the website — including guides, FAQs, and educational materials — is general in nature and should not be construed as specific advice. Panha does not guarantee the accuracy, completeness, or applicability of any such content.'
          }
          <br />
          <br />
          <strong>3.5</strong>
          {
            ' If you are experiencing thoughts of self-harm, severe distress, or psychological crisis, you are encouraged to immediately contact professional or emergency services, including national helplines such as AASRA (+91 9820466726) or Snehi (+91 9582208181).'
          }
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">USER ACCOUNT</h2>
        <p className="mb-6">
          Some features of the website may require registration or account creation. When creating an account,
          you must provide accurate, complete, and up-to-date information.
          <br />
          <br />
          You agree not to impersonate another individual, use a false identity, or misrepresent your
          affiliation with any entity while accessing or interacting with Panha.
          <br />
          <br />
          You are solely responsible for maintaining the confidentiality of your account credentials (such as
          username and password) and for all activities that occur under your account.
          <br />
          <br />
          {
            'Panha shall not be liable for any loss, damage, or unauthorized access resulting from your failure to maintain confidentiality. '
          }
          <br />
          <br />
          The Company reserves the right to refuse registration, disable, or terminate any account that
          violates these Terms or is deemed harmful to the integrity or safety of the platform.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">USER CONDUCT</h2>
        <p className="mb-6">
          By using the Panha website, you agree to comply with all applicable laws, ethical guidelines, and
          the following standards of conduct:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          {prohibitedConduct.map((item) => (
            <li key={item.text}>{item.text}</li>
          ))}
        </ul>
        <p className="mb-6">
          Panha maintains the discretion to restrict, monitor, or remove user access that breaches these
          conduct standards without prior notice.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">THIRD-PARTY LINKS</h2>
        <p className="mb-6">
          The Panha website may include hyperlinks or references to external websites, social media accounts,
          or third-party resources that are provided for informational convenience.
          <br />
          <br />
          Panha does not own, operate, or control these third-party sites and is not responsible for their
          accuracy, policies, or content. Accessing third-party sites is at your own discretion and risk.
          <br />
          <br />
          Inclusion of external links does not constitute endorsement, recommendation, or partnership by
          Panha. Users are encouraged to review the respective terms and privacy practices of any linked
          website before interacting with it.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">DATA AND PRIVACY (DPDP ACT COMPLIANCE)</h2>
        <p className="mb-6">
          {
            'Panha values your privacy and processes all personal data strictly in accordance with our Privacy Policy and the '
          }
          <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>
          {' of India.'}
          <br />
          <br />
          Information collected through the website — such as contact details, verification documents,
          cookies, analytics, and booking information — is used solely to facilitate peer-support services,
          ensure trust and safety, and comply with legal obligations.
          <br />
          <br />
          {
            'As a Data Principal under the DPDP Act, 2023, you have the statutory right to access, correct, complete, and request erasure of your personal data, as well as access our dedicated Grievance Redressal mechanism via '
          }
          <a href="mailto:info@panhacare.com" className="text-blue-600 underline">
            info@panhacare.com
          </a>
          .
          <br />
          <br />
          Panha adheres strictly to purpose limitation and does not sell, rent, or trade your personal
          information with third parties for commercial marketing purposes. While state-of-the-art security
          measures are maintained, you acknowledge the inherent risks associated with digital transmission
          over the internet.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">PAYMENT TERMS</h2>
        <p className="mb-6">
          Where applicable, the website may facilitate paid sessions.
          <br />
          <br />
          Payment transactions are securely processed through verified payment gateways integrated on the
          website.
          <br />
          <br />
          Once a session begins, fees are non-refundable, except in cases of technical failure or cancellation
          initiated by Panha.
          <br />
          <br />
          Panha reserves the right to modify pricing, introduce promotional offers, or adjust session
          durations without prior notice.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">TERMINATION OR SUSPENSION</h2>
        <p className="mb-6">
          Panha reserves the absolute right to suspend, restrict, or terminate access to the website or any
          account, without prior notice, if it believes a user has violated these Terms or engaged in
          activities harmful to the platform’s reputation or other users. Termination does not limit Panha’s
          right to pursue legal remedies for any misuse, fraudulent activity, or breach of contract.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">CONTACT INFORMATION</h2>
        <p className="mb-6">
          For any concerns, clarifications, or support related to these Terms, you may contact us at:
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
