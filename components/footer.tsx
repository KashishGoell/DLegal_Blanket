export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg mb-4">D'Legal Blanket</h3>
            <p className="text-primary-foreground/80 text-sm">
              Providing comprehensive legal solutions with integrity and expertise since 2017.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/about" className="hover:text-accent transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/litigation" className="hover:text-accent transition-colors">
                  Litigation
                </a>
              </li>
              <li>
                <a href="/corporate-laws" className="hover:text-accent transition-colors">
                  Corporate Services
                </a>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="font-bold mb-4">Important Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/privacy-policy"
                  className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <span>›</span> Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer-"
                  className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <span>›</span> Disclaimer
                </a>
              </li>
              <li>
                <a
                  href="/terms-and"
                  className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <span>›</span> Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-sm text-primary-foreground/80 mb-2">
              Phone: +91 8881113434
            </p>
            <p className="text-sm text-primary-foreground/80">
              Email: dlegalblanket@gmail.com
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
          <p>&copy; 2025 D'Legal Blanket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
