import React, { useState } from "react";
import "../styles/faq.css";
import { Plus, Minus } from "lucide-react";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    "How to buy a product?",
    "How can I make refund from your website?",
    "I am a new user. How should I start?",
    "Returns and refunds",
    "Are my details secured?",
    "I am a new user. How should I start?",
  ];

  const answer =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sed nulla facilisis, gravida metus egestas, facilisis orci. Sed tincidunt pellentesque nisl, in vestibulum libero rhoncus nec. Integer at arcu eget massa sodales vehicula sed sit amet libero. Donec elementum eget libero a interdum.";

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      {/* Header Banner */}
      <div className="faq-header">
        <div className="faq-header-left">Frequently Asked Questions</div>
        <div className="faq-header-right">
          Home <span className="breadcrumb-divider">›</span> Faq
        </div>
      </div>

      {/* Headings */}
      <div className="faq-heading">
        <h2>Faq</h2>
        <p>Frequently Asked Questions</p>
      </div>

      {/* FAQ Section */}
      <div className="faq-container">
        {faqs.map((question, index) => (
          <div key={index} className="faq-item">
            <div className="faq-question" onClick={() => toggleFaq(index)}>
              <span>{question}</span>
              {openIndex === index ? (
                <Minus size={20} className="faq-icon" />
              ) : (
                <Plus size={20} className="faq-icon" />
              )}
            </div>
            {openIndex === index && <div className="faq-answer">{answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
