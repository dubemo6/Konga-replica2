import React from 'react';
import Button from './button';

const ABOUT_LINKS = ['Contact Us', 'About Us', 'Careers', 'Our Blog'];
const PAYMENT_LINKS = ['KongaPay', 'Wallet', 'Verve', 'Mastercard'];
const BUYING_LINKS = [
  'Buyer Safety Centre',
  'Konga Buyer Protection',
  'How to Shop on Konga',
  'Konga Return Policy',
];
const SOCIAL_ICONS = ['f', 't', 'i', 'y', 'g'];

export default function Footer() {
  return (
    <footer className="bg-[#121212] text-white">
      {/* Support & Newsletter Bar */}
      <div className="bg-[#2e2e2e] py-8">
        <div className="max-w-[1300px] mx-auto px-6 flex flex-wrap gap-8 justify-between items-center">
          <div className="flex gap-10">
            <SupportItem icon="?" label="HELP CENTER" detail="help.konga.com" />
            <SupportItem icon="✉" label="EMAIL SUPPORT" detail="care@konga.com" />
            <SupportItem icon="📞" label="PHONE SUPPORT" detail="0809 460 5555" />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Email Address"
              className="bg-white px-4 py-2.5 rounded-sm text-black text-xs w-64 outline-none"
            />
            <Button variant="pink" size="md" className="!rounded-sm uppercase text-xs">Subscribe</Button>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="max-w-[1300px] mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-[11px]">
          <FooterLinkGroup title="About Konga" links={ABOUT_LINKS} />
          <FooterLinkGroup title="Payment" links={PAYMENT_LINKS} />
          <div className="md:col-span-2">
            <FooterLinkGroup title="Buying on Konga" links={BUYING_LINKS} />
          </div>
          <div className="md:col-span-2">
            <h5 className="font-bold mb-4 uppercase text-gray-400 tracking-wider">
              Download & Shop on the Go
            </h5>
            <div className="flex gap-4 mb-8">
              <StoreButton label="Download on" store="App Store" />
              <StoreButton label="Get it on" store="Google Play" />
            </div>
            <h5 className="font-bold mb-4 uppercase text-gray-400 tracking-wider">Connect With Us</h5>
            <div className="flex gap-3">
              {SOCIAL_ICONS.map((s) => (
                <div
                  key={s}
                  className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#ed017f] cursor-pointer transition-colors uppercase font-bold text-[10px]"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-[10px] tracking-wide">
          <p>Copyright © 2026 Konga.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function SupportItem({ icon, label, detail }) {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center">{icon}</div>
      <div className="text-[11px] font-bold">
        {label}
        <br />
        <span className="font-normal opacity-60">{detail}</span>
      </div>
    </div>
  );
}

function FooterLinkGroup({ title, links }) {
  return (
    <div>
      <h5 className="font-bold mb-4 uppercase text-gray-400 tracking-wider">{title}</h5>
      <ul className="space-y-2 opacity-80">
        {links.map((link) => (
          <li key={link} className="cursor-pointer hover:opacity-100">
            {link}
          </li>
        ))}
      </ul>
    </div>
  );
}

function StoreButton({ label, store }) {
  return (
    <div className="bg-black border border-gray-700 px-3 py-1.5 rounded flex items-center gap-2 cursor-pointer">
      <div className="text-[8px] uppercase font-bold text-gray-400 leading-none">
        {label}
        <br />
        <span className="text-xs text-white">{store}</span>
      </div>
    </div>
  );
}