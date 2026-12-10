
import React, { useState } from 'react';
import CaseEvaluationModal from './CaseEvaluationModal';

const CaseEvaluationWidget = () => {
  const [show, setShow] = useState(false);

  const handleOpen = () => setShow(true);
  const handleClose = () => setShow(false);

  return (
    <>
      <button
        type="button"
        className="ce-floating-button dark-background"
        onClick={handleOpen}
        aria-label="Free Case Evaluation"
        aria-haspopup="dialog"
        aria-expanded={show}
      >
        <i
          className="bi bi-clipboard-check ce-floating-icon"
          aria-hidden="true"
        />

        <span className="ce-floating-content">
          <span className="ce-floating-title">
            Free Case Evaluation
          </span>

          <span className="ce-floating-languages">
            English · 한국어 · Español
          </span>
        </span>

        {/* <i
          className="bi bi-chevron-right ce-floating-arrow"
          aria-hidden="true"
        /> */}
      </button>

      <CaseEvaluationModal
        show={show}
        onHide={handleClose}
      />
    </>
  );
};

export default CaseEvaluationWidget;