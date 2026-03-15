import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import "./ReviewPage.css";

function ReviewPage() {
  const [input, setInput] = useState("");
  const [review, setReview] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const reviewUrl = "https://search.google.com/local/writereview?placeid=ChIJc-wq1nbLWTkR6DW5-N9HEio";

  const generateReview = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch("https://google-review-be.onrender.com/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: input }),
      });

      const data = await res.json();
      setReview(data.review);
    } catch (error) {
      console.error("Error generating review:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyAndRedirect = () => {
    navigator.clipboard.writeText(review);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    
    setTimeout(() => {
      window.location.href = reviewUrl;
    }, 500);
  };

  const handleReset = () => {
    setInput("");
    setReview("");
  };

  const toggleQR = () => {
    setShowQR(!showQR);
  };

  return (
    <div className="review-container">
      <div className="review-card">
        {/* Header Section */}
        <div className="review-header">
          <div className="logo-wrapper">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
              </svg>
            </div>
          </div>
          <h1 className="title">Share Your Experience</h1>
          <p className="subtitle">
            Tell us about your visit and we'll help you craft the perfect review
          </p>
        </div>

        {/* Input Section */}
        <div className="review-section">
          <label className="section-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Your Experience
          </label>
          <div className="textarea-wrapper">
            <textarea
              rows="5"
              placeholder="Share details about your experience... What did you like? How was the service? Any memorable moments?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="review-input"
            />
            <div className="char-count">
              {input.length} characters
            </div>
          </div>
          
          <button 
            onClick={generateReview} 
            disabled={isLoading || !input.trim()}
            className="btn-primary"
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Generating...
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                Generate Review
              </>
            )}
          </button>
        </div>

        {/* Generated Review Section */}
        {review && (
          <div className="generated-section animate-fade-in">
            <div className="section-divider"></div>
            
            <label className="section-label success-label">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              Generated Review
            </label>
            
            <div className="review-output">
              <p>{review}</p>
            </div>

            <div className="action-buttons">
              <button 
                onClick={copyAndRedirect} 
                className="btn-success"
              >
                {copied ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1M8 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M8 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m0 0h2a2 2 0 0 1 2 2v3m2 4H10m4-10v4"/>
                    </svg>
                    Copy & Post Review
                  </>
                )}
              </button>
              
              <div className="button-row">
                <button 
                  onClick={toggleQR}
                  className="btn-qr"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7"/>
                    <rect x="14" y="3" width="7" height="7"/>
                    <rect x="14" y="14" width="7" height="7"/>
                    <rect x="3" y="14" width="7" height="7"/>
                  </svg>
                  {showQR ? "Hide QR Code" : "Show QR Code"}
                </button>
                
                <button 
                  onClick={handleReset}
                  className="btn-secondary"
                >
                  Start Over
                </button>
              </div>
            </div>

            {/* QR Code Section */}
            {showQR && (
              <div className="qr-section animate-fade-in">
                <div className="qr-card">
                  <div className="qr-header">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7"/>
                      <rect x="14" y="3" width="7" height="7"/>
                      <rect x="14" y="14" width="7" height="7"/>
                      <rect x="3" y="14" width="7" height="7"/>
                    </svg>
                    <span>Scan to Review</span>
                  </div>
                  <div className="qr-code-wrapper">
                    <QRCodeSVG 
                      value={reviewUrl}
                      size={200}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                  <p className="qr-hint">Scan this QR code to write a review directly</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="review-footer">
          <p>Your feedback helps others make informed decisions</p>
        </div>
      </div>
    </div>
  );
}

export default ReviewPage;
