import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Is Stream Chat free to use?',
      answer: 'Yes! Stream Chat offers a free tier with basic features. We also have premium plans for users who need advanced features like unlimited message history, file sharing, and priority support.'
    },
    {
      question: 'How secure is my data?',
      answer: 'Your security is our top priority. All messages are encrypted end-to-end, meaning only you and the person you\'re communicating with can read them. We never store your messages on our servers.'
    },
    {
      question: 'Can I use Stream Chat on multiple devices?',
      answer: 'Absolutely! Stream Chat works seamlessly across web, iOS, Android, and desktop. Your conversations sync in real-time across all your devices.'
    },
    {
      question: 'How many people can be in a group chat?',
      answer: 'Our free tier supports up to 50 participants per group. Premium plans allow up to 1000 participants, making it perfect for large teams and communities.'
    },
    {
      question: 'Does Stream Chat support file sharing?',
      answer: 'Yes, you can share photos, videos, documents, and other files up to 100MB in size. Premium users can share files up to 500MB.'
    },
    {
      question: 'How do I get started?',
      answer: 'Simply click the "Sign Up" button at the top of this page, create your account, and start chatting immediately. No credit card required for the free tier.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq">
      <div className="faq-container">
        <div className="faq-header">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <p className="faq-description">Find answers to common questions about Stream Chat</p>
        </div>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                onClick={() => toggleFAQ(index)}
                className="faq-question"
              >
                <span className="faq-question-text">{faq.question}</span>
                <svg
                  className={`faq-icon ${openIndex === index ? 'faq-icon-open' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="faq-answer">
                  <p className="faq-answer-text">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
