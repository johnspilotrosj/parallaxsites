/* The words of the five legal pages. Rules for changing them:
   - They repeat what the rest of the site says about price, payment and ownership. Change both together.
   - If the site ever gets cookies, analytics, a new form service or its own checkout, change Privacy in the same commit.
   - Update UPDATED whenever the meaning changes.
   - Idaho Code 48-603G (online renewals): cancelling must be possible online and free, and a yearly plan needs a notice
     30 to 60 days before it renews. Don't offer a phone number as a way to cancel unless it is toll-free.
   - Idaho Code 29-110: don't add a deadline for bringing a claim or a court outside Idaho. Both are void here. */
import type { ReactNode } from 'react';

export const UPDATED = 'December 28, 2026';
export const ADDRESS = 'P.O. Box 876, McCall, ID 83638';
type Part = [string, ReactNode];
export type Doc = { path: string; nav: string; title: string; lead: string; parts: Part[] };

const Form = ({ children = 'contact form' }: { children?: ReactNode }) => <a href="#contact">{children}</a>;
const Refunds = () => <a href="/refunds/">Refund and Cancellation Policy</a>;
const Prices = () => <a href="/pricing/">pricing page</a>;

const terms: Part[] = [
  ['Who this covers', <>
    <p>Parallax Web Design (“Parallax”, “we”, “us”) is the web design business of John Spilotros and Ethan Gardner in McCall, Idaho. “You” means the person using this site, or the business you are acting for. If you act for a business, you confirm you are allowed to agree for it.</p>
    <p>These terms apply when you use parallaxsites.com, ask for a mockup, or buy anything from us. By asking for a mockup, approving work or paying, you agree to them and to the <Refunds />. If we sign a separate written agreement with you, that agreement wins wherever the two differ.</p>
    <p>There is no minimum term. “No long-term contract” on this site means you can stop any plan whenever you like. It doesn’t mean that no terms apply.</p>
  </>],
  ['The free mockup', <>
    <p>The mockup costs nothing and doesn’t commit you to buying. Until you pay for the finished site, the mockup’s design, code and wording belong to us, and you may only use them to decide whether you want the site. Your own name, logo, photos and text stay yours.</p>
    <p>We can decline a request, or stop work on a mockup, at any time before you have paid.</p>
  </>],
  ['Prices and what’s included', <>
    <p>Packages, add-ons and prices are on our <Prices />. Full Presence and anything not listed there gets a price in writing before work starts. If you ask for more than we agreed on, we tell you the price first and start only when you say yes.</p>
    <p>Prices don’t include sales tax, where it applies, or things you buy from other companies, such as your domain, ad spend, stock photos or paid software.</p>
    <p>The price you agreed to for a one-time job won’t change. We may change the price of a plan, but only after telling you by email at least 30 days ahead, so you can cancel first.</p>
  </>],
  ['Approving and paying for your site', <>
    <p>A website build is due after you tell us, in writing, that the finished site is right. A text or email counts. We then put it live on your domain. If you never approve it, you owe nothing for the build.</p>
    <p>Get Found setup and add-ons are paid when you order them, unless we agree otherwise in writing.</p>
    <p>Before you approve, please check everything on the site: prices, hours, phone numbers, names, licenses and claims. You know your business and we don’t, so once you approve it, you are responsible for those facts being right.</p>
  </>],
  ['Monthly and yearly plans', <>
    <p><strong>Plans renew automatically.</strong> A monthly plan charges your card every month and a yearly plan every year, at the price you signed up for, until you cancel.</p>
    <p><strong>Cancel anytime, free, online.</strong> Send “cancel my plan” through the <Form /> on this site. Cancelling stops all future charges. The details are in the <Refunds />.</p>
    <p>If you pay yearly, we email you 30 to 60 days before the renewal date with the price and how to cancel.</p>
    <p>If a payment fails, we let you know and give you 14 days to fix it before we pause the plan.</p>
  </>],
  ['What we need from you', <>
    <p>You agree to give us accurate information and to answer questions we need answered to finish. We aren’t responsible for delays while we wait.</p>
    <p>You confirm that you own, or have permission to use, every logo, photo, video, review and piece of text you give us or ask us to use. That includes permission from the people who appear in it.</p>
    <p>If your trade has advertising, licensing, privacy or disclosure rules, tell us before you approve the site. Knowing and following the rules for your business is up to you. We aren’t lawyers and we don’t give legal advice.</p>
  </>],
  ['Who owns what', <>
    <p>Your domain is registered in your name. Once the build is paid for, the finished site is yours: we transfer to you whatever rights we hold in the design, wording and code we made for it.</p>
    <p>Some parts of any site belong to other people, such as fonts, open-source code and stock photos. Those stay under their own licenses. We keep the general tools and methods we use for every client. We may use software, including AI tools, to help design, write and build the work.</p>
    <p>We may show the finished site as an example of our work. If you’d rather we didn’t, tell us and we’ll take it down.</p>
  </>],
  ['Other companies’ services', <>
    <p>Sites and marketing depend on companies we don’t control, such as hosting providers, domain registrars, Google, Stripe, Instagram and Facebook. Their own terms apply to you. They can change, go down, or suspend an account, and we aren’t responsible when they do. If it affects you, we’ll help where we reasonably can.</p>
  </>],
  ['No promised results', <>
    <p>We build in the basics that search engines look for. We don’t promise a Google ranking, or any number of visits, calls, sales, followers or reviews, because nobody honestly can. Times we give for finishing work or making updates are what usually happens, not a guarantee.</p>
  </>],
  ['Texts, ads, photos and video', <>
    <p>If we set up missed-call texts, run ads, or post for you, we act on your instructions and for your business. You are responsible for having any permission the law requires before people are texted or filmed at your business, and for claims, offers and prices you approve. Tell us right away if someone asks not to be contacted.</p>
    <p>Google Ads spend is charged to you by Google and is separate from our fee.</p>
  </>],
  ['Your site after it’s live', <>
    <p>With a plan, we host the site and look after it. Without one, you decide who hosts and maintains it, and we aren’t responsible for keeping it updated, secure or backed up. In both cases, keep your own copies of anything you can’t afford to lose.</p>
    <p>If you or someone else changes the site, we aren’t responsible for problems that change causes. We can fix them for a price we agree on first.</p>
    <p>If you leave, ask us and we’ll hand over your site files and help point your domain somewhere else.</p>
  </>],
  ['Using this website', <>
    <p>Please don’t try to break into, overload or copy this site, send false information through the form, or use it for anything illegal. Our name, logo, design and wording belong to us or to the people who licensed them to us.</p>
  </>],
  ['Our promise, and its limits', <>
    <p>We’ll do the work with reasonable care and skill. If your live site doesn’t match what you approved, tell us within 30 days of it going live and we’ll fix it free. If we can’t, we’ll refund the build price.</p>
    <p className="caps"><strong>Apart from that promise, and as far as the law allows, this website and our services are provided “as is”. We make no other warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, title and non-infringement, or that anything will run without interruption or errors.</strong></p>
  </>],
  ['Limit on what we can owe', <>
    <p className="caps"><strong>As far as the law allows, neither John, Ethan nor Parallax is liable for lost profits, lost sales, lost data, or indirect, special, incidental, consequential or punitive damages. The most we can owe you in total, for all claims connected to our work, this site or these terms, is the amount you paid us in the 12 months before the problem happened, or $100 if you paid nothing.</strong></p>
    <p>This doesn’t limit liability for fraud, for harm caused on purpose or through gross negligence, or for anything else the law doesn’t let us limit. It also doesn’t take away rights that consumer protection law gives you.</p>
  </>],
  ['Claims caused by your material or business', <>
    <p>If someone brings a claim against us because of material you gave us, facts or claims you approved, your products or services, or your breaking these terms or the law, you agree to cover the reasonable costs, damages and legal fees that result. This doesn’t apply to the part of a claim that we caused. We’ll tell you promptly and won’t settle in a way that costs you money without asking you first.</p>
  </>],
  ['Ending things', <>
    <p>You can stop at any time. We can end a plan with 30 days’ notice, or right away if you break the law, mistreat us, or don’t pay after we’ve reminded you. If we end a plan and you haven’t done any of those things, we refund the time you paid for and didn’t get.</p>
  </>],
  ['If we disagree', <>
    <p>Tell us first, and give us 30 days to put it right. Most things can be solved with a conversation. This doesn’t stop either of us from meeting a legal deadline or asking a court for urgent help.</p>
    <p>If that doesn’t work, Idaho law applies, and any court case goes to the state courts in Valley County, Idaho, small claims included, or to the federal court that covers Idaho. If consumer law where you live gives you the right to sue somewhere else, you keep that right.</p>
  </>],
  ['The rest', <>
    <p>If a court finds one part of these terms can’t be enforced, the rest still applies. If one of us lets something slide once, that doesn’t give up the right to it later. Neither of us is responsible for delays caused by things outside our control, such as storms, wildfires, outages or illness.</p>
    <p>You can’t pass your agreement to someone else without asking us, except to a buyer of your business. We can move ours to a company that John and Ethan form or that takes over Parallax, and we’ll tell you if we do.</p>
    <p>We may update these terms. The date on this page changes when we do, and if you’re on a plan we’ll email you about any important change at least 30 days before it applies. Work you’ve already paid for stays under the terms from when you paid.</p>
  </>],
];

const privacy: Part[] = [
  ['What you send us', <>
    <p>The contact form asks for your name, business name and email, plus a message if you want to add one. If you call, text or email us, we have your number or address and what you said. If you hire us, we also keep what we need to do the work, such as photos, logins you choose to share, and records of what you paid.</p>
  </>],
  ['What we look up', <>
    <p>We look for businesses that might want a website. We may note a business’s name, town, website, and the email or phone number it has published, and send it an email about our work. We may also build a mockup from what is already public, such as hours, services and photos.</p>
    <p>If you’d rather not hear from us, or want a mockup of your business taken down, tell us and we’ll do it.</p>
  </>],
  ['Cookies and tracking', <>
    <p>This site sets no cookies, shows no ads and runs no analytics or tracking scripts. It keeps one small note in your browser, so the opening animation plays only once per visit. The note says nothing about you, is never sent to us, and disappears when you close the tab.</p>
    <p>We don’t follow you across other websites, and we don’t let others do it here. So the site works the same if your browser sends a “Do Not Track” or Global Privacy Control signal.</p>
    <p>Our host, GitHub Pages, records visitors’ IP addresses for security, as web hosts normally do. Google tells us which searches led people here, as totals and not as names.</p>
  </>],
  ['How we use it', <>
    <p>To answer you, build and look after your site, take payment, tell businesses about our work, keep tax and business records, prevent abuse, and follow the law. We don’t use it for anything unrelated without asking you.</p>
  </>],
  ['Who else sees it', <>
    <p>We don’t sell your information or share it for other companies’ advertising. John and Ethan both see it. It also passes through companies that help us run the business, under their own privacy policies:</p>
    <ul>
      <li><a href="https://formspree.io/legal/privacy-policy">Formspree</a> delivers the contact form.</li>
      <li><a href="https://stripe.com/privacy">Stripe</a> takes card payments. We never see or store your full card number.</li>
      <li><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a> hosts this site.</li>
      <li>Email, phone, file storage, web hosting and domain companies, and software that helps us research, design, write and build, including AI tools.</li>
    </ul>
    <p>We may also share information if the law requires it, to protect someone’s rights or safety, or with a company that takes over Parallax.</p>
  </>],
  ['How long we keep it', <>
    <p>As long as we need it to answer you, do the work, or keep the tax and business records we’re required to have. If you ask us not to contact you, we keep just enough to remember that.</p>
  </>],
  ['Your choices', <>
    <p>Wherever you live, you can ask what we have about you, or ask us to correct or delete it. Use the <Form /> or write to {ADDRESS}. We may need to check it’s really you, and we may have to keep some records by law. We won’t treat you any differently for asking.</p>
  </>],
  ['Security', <>
    <p>This site uses an encrypted connection, and only the two of us and the companies above handle your information. No system is perfectly safe, so please don’t send passwords, card numbers or ID numbers through the form. If a breach ever puts your information at risk, we’ll tell you as the law requires.</p>
  </>],
  ['Websites we build for clients', <>
    <p>A client’s own website is run by that client. If you filled in a form on one, their privacy policy applies, not this one.</p>
  </>],
  ['Children', <>
    <p>This site is for businesses. It isn’t meant for children under 13, and we don’t knowingly collect their information. If you think we have, tell us and we’ll delete it.</p>
  </>],
  ['Outside the United States', <>
    <p>We work in the United States, and your information is handled there.</p>
  </>],
  ['Changes', <>
    <p>If we change this policy, we change the date on this page. If a change matters to information we already have about you, we’ll also email you when we have your address.</p>
  </>],
];

const refunds: Part[] = [
  ['Before you approve your site', <>
    <p>The mockup is free. You pay for a website build only after you approve the finished site, so if it isn’t for you, you walk away and owe nothing.</p>
  </>],
  ['After you’ve paid for a build', <>
    <p>Because you see and approve the finished site first, the build price isn’t refundable after that, with these exceptions:</p>
    <ul>
      <li>We haven’t put the site live, and you ask us to stop. You get a full refund and the site stays ours.</li>
      <li>The live site doesn’t match what you approved. Tell us within 30 days of it going live and we’ll fix it free. If we can’t, you get the build price back.</li>
    </ul>
  </>],
  ['Monthly plans', <>
    <p>Monthly plans renew every month until you cancel. Cancel anytime and you won’t be charged again. The plan keeps running to the end of the month you’ve paid for, and we don’t refund part of a month.</p>
  </>],
  ['Yearly plan', <>
    <p>The yearly plan is $1,000 and renews every year until you cancel. We email you 30 to 60 days before it renews.</p>
    <p>If you cancel partway through, we refund what’s left after charging the normal $100 for each month you’ve started. Cancel in month four, for example, and you get $600 back. From month ten there is nothing left to refund, and the plan runs to the end of the year.</p>
  </>],
  ['How to cancel', <>
    <p>Send “cancel my plan” through the <Form /> with your business name and the email you signed up with. It’s free, and you don’t have to give a reason. We’ll confirm by email. The date you send it is the date that counts.</p>
    <p>Your site is still yours. Before the plan ends, we’ll give you the files or help you move it. Hosting through us stops when the plan does, unless we agree on something else.</p>
  </>],
  ['Get Found setup', <>
    <p>The $250 setup is fully refundable until we start work. After that, we refund the part we haven’t done.</p>
  </>],
  ['Add-ons', <>
    <ul>
      <li><strong>Site audit:</strong> refundable until we send it to you.</li>
      <li><strong>Photo and video day:</strong> refundable if you cancel at least 48 hours ahead. If the weather is bad, or either of us is sick, we move the date at no charge.</li>
      <li><strong>Branding refresh and extra reels:</strong> refundable until we start. After that, we refund the part we haven’t done.</li>
      <li><strong>Monthly add-ons:</strong> the same as monthly plans.</li>
    </ul>
  </>],
  ['Full Presence and custom jobs', <>
    <p>Your written quote says how these are refunded. If it doesn’t, we refund the part we haven’t done.</p>
  </>],
  ['What we can’t refund', <>
    <p>Money paid to other companies for you, such as domain registration, ad spend, printing and paid software, is refundable only if they refund it.</p>
  </>],
  ['How refunds are paid', <>
    <p>Ask through the <Form />. If you’re owed a refund, we send it to the card you paid with within 10 business days. Your bank may take a few more days to show it.</p>
    <p>If we charged you by mistake, you get all of it back. If a charge looks wrong, please ask us before you dispute it with your bank, because we can usually fix it faster. You still have every right to dispute it.</p>
    <p>Nothing here takes away refund rights the law gives you.</p>
  </>],
];

const accessibility: Part[] = [
  ['What we aim for', <>
    <p>We want everyone to be able to use this site, including people who use a screen reader, a keyboard or larger text. We aim for the Web Content Accessibility Guidelines (WCAG) 2.1, level AA. We check our own work, and no outside company has certified the site.</p>
  </>],
  ['What we’ve done', <>
    <ul>
      <li>Animations are reduced when your device is set to reduce motion.</li>
      <li>Menus, questions and the form are built to work with a keyboard, and the part you’re on is outlined.</li>
      <li>There is a link to skip past the menu.</li>
      <li>Form fields have labels, and photos that carry meaning have descriptions.</li>
    </ul>
  </>],
  ['If something doesn’t work', <>
    <p>Tell us through the <Form />, or call or text the numbers below. Say which page it was and what went wrong. We’ll get you the information another way and work on fixing the page.</p>
  </>],
  ['Sites we build', <>
    <p>We build client sites with the same aim. Each client decides what goes on their site after it’s live, so please contact that business about its own site.</p>
  </>],
];

const copyright: Part[] = [
  ['Mockups of real businesses', <>
    <p>Sometimes we build a mockup for a business before it has hired us, to show what its site could look like. It uses that business’s public name, details and photos. A mockup isn’t the business’s official site, and it doesn’t mean the business works with us or recommends us.</p>
    <p>If a mockup shows your business and you want it gone, ask through the <Form />. You don’t need to give a reason, and we’ll take it down.</p>
  </>],
  ['Something of yours is on a site we run', <>
    <p>If we’ve used your photo, text or design without permission, tell us and we’ll look at it quickly. Send this through the <Form /> or to {ADDRESS}:</p>
    <ul>
      <li>your name and how to reach you</li>
      <li>what the work is, and that you own it or act for the owner</li>
      <li>the web address where you saw it</li>
      <li>a statement that you honestly believe the use isn’t allowed, and that what you’ve told us is accurate</li>
    </ul>
    <p>We’ll take it down, credit it or replace it if you’re right. If we think there’s been a mistake, we’ll explain why.</p>
  </>],
  ['Names and logos', <>
    <p>Business names, logos and trademarks shown on this site or in a mockup belong to their owners. We use them only to say who or what we’re talking about.</p>
  </>],
  ['Our own work', <>
    <p>The design, wording and code of this site belong to Parallax Web Design, apart from parts licensed from others. Please ask before you reuse them.</p>
  </>],
];

export const DOCS: Doc[] = [
  { path: '/terms/', nav: 'Terms', title: 'Terms of Service', lead: 'The rules for using this site and working with us.', parts: terms },
  { path: '/privacy/', nav: 'Privacy', title: 'Privacy Policy', lead: 'What we collect, why, and what you can ask us to do with it.', parts: privacy },
  { path: '/refunds/', nav: 'Refunds', title: 'Refunds and Cancellation', lead: 'When you get money back, and how to stop a plan.', parts: refunds },
  { path: '/accessibility/', nav: 'Accessibility', title: 'Accessibility', lead: 'How we try to make this site work for everyone.', parts: accessibility },
  { path: '/copyright/', nav: 'Copyright', title: 'Copyright and Mockups', lead: 'Whose work is whose, and how to get something taken down.', parts: copyright },
];
