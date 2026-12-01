"use client";

import { FilloForm, type FormSchema } from "@usefillo/react";
import starter from "../starter-form.json";

const formId = process.env.NEXT_PUBLIC_FILLO_FORM_ID?.trim();

export function FeedbackCard() {
  return (
    <section id="feedback" className="feedback-card" aria-labelledby="feedback-title">
      <div className="feedback-heading">
        <div>
          <h2 id="feedback-title">Tell us about this page</h2>
          <p>Give it a rating and tell us what we should fix.</p>
        </div>
      </div>

      {formId ? (
        <FilloForm formId={formId} showTitle={false} />
      ) : (
        <>
          <aside className="setup" role="status">
            <strong>Preview mode</strong>
            <span>Set <code>NEXT_PUBLIC_FILLO_FORM_ID</code> to your published form ID to collect feedback.</span>
          </aside>
          <FilloForm
            form={starter.schema as FormSchema}
            renderOnly
            showTitle={false}
            renderSuccess={() => (
              <div className="preview-success">
                <span aria-hidden="true">✓</span>
                <h3>Preview finished</h3>
                <p>Your answers stayed in this preview.</p>
              </div>
            )}
          />
        </>
      )}
    </section>
  );
}
