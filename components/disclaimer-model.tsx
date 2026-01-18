"use client"

import { useEffect, useState } from "react"

export default function DisclaimerModel() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem("disclaimerAccepted")
    if (!accepted) {
      setIsOpen(true)
    }
  }, [])

  const handleAgree = () => {
    localStorage.setItem("disclaimerAccepted", "true")
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">
      <div className="max-w-lg w-full bg-background rounded-2xl shadow-2xl p-6 md:p-8 overflow-y-auto max-h-[90vh]">
        <h2 className="text-xl font-bold text-primary mb-4 text-center">
          Disclaimer
        </h2>

        <p className="text-sm text-foreground/80 mb-4">
          Under the rules of the <strong>Bar Council of India</strong>, legal
          professionals and law firms are prohibited from soliciting work or
          advertising in any form. By accessing this website, the user
          acknowledges the following:
        </p>

        <ol className="space-y-4 text-sm text-foreground/80 list-decimal list-inside">
          <li>
            <strong>No Solicitation or Advertisement:</strong>  
            There has been no advertisement, personal communication,
            solicitation, invitation, or inducement of any kind from
            D-Legal Blanket or its members.
          </li>

          <li>
            <strong>Purpose of Website:</strong>  
            This website is solely for informational purposes regarding the
            Firm, its areas of practice, and its team members.
          </li>

          <li>
            <strong>Voluntary Access:</strong>  
            The user accesses this website voluntarily for personal or
            professional use. The Firm has not initiated any solicitation.
          </li>

          <li>
            <strong>No Legal Advice:</strong>  
            The contents of this website do not constitute legal advice and do
            not create a lawyer-client relationship.
          </li>

          <li>
            <strong>No Liability:</strong>  
            The Firm shall not be responsible for any action taken based on the
            information provided herein.
          </li>

          <li>
            <strong>Intellectual Property:</strong>  
            All content on this website is the intellectual property of the
            Firm and may not be reproduced without permission.
          </li>
        </ol>

        <div className="mt-8 text-center">
          <button
            onClick={handleAgree}
            className="px-8 py-3 rounded-lg bg-accent text-accent-foreground
                       font-semibold hover:bg-accent/90 transition"
          >
            I AGREE
          </button>
        </div>
      </div>
    </div>
  )
}
