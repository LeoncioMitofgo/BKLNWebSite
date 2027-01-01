import type { PostText } from '../../../content'

export const post: PostText = {
  title: 'Has your website been hacked? How to tell and what to do on day one',
  excerpt: 'An infected website usually keeps working as normal, and the owner is the last to find out. Five signs you can check today without any coding, and what to do, in order, if you find something.',
  content: `## If it’s happening right now

1. **Don’t delete anything.** What you delete takes with it the clues about how they got in.
2. **Call your hosting company**, the one that stores your website, and ask them to close it from their side.
3. **Stay out of the admin panel** for now. Some of these programs start working every time someone opens it.

Then go to [What to do on day one, in order](#what-to-do-on-day-one-in-order), further down. The rest can wait.

## The owner is usually the last to find out

Hardly anyone breaks into a website to wreck it. One that works and has a good name on Google is worth far more than one that’s down: it can be used to sell fake pills, to trick your visitors or to steal their passwords. That’s why whoever gets in tries to go unnoticed. Many of these programs hide when the person looking is an administrator, and only show themselves to strangers.

Two examples from 2026:

- In March, the security company Rapid7 counted [more than 250 ordinary websites](https://www.rapid7.com/blog/post/tr-malicious-websites-wordpress-compromise-advances-global-stealer-operation/) showing their visitors a fake “prove you’re human” check. It asked them to press a few keys, and those keys installed a program that steals passwords.
- In October, Monarx found on [more than a thousand servers](https://www.monarx.com/press-news/master-guardian-pharma-spam-network-hiding-as-a-security-plugin) plugins that claimed to protect the website and did the opposite: they published fake pharmacy pages and hid them from the owner.

Nobody picked those businesses. These are programs that roam the internet trying doors, and they go in wherever they find one open.

## Five signs you can check today

Start from the outside, without going into the admin panel.

1. **Google knows pages you didn’t write.** Type \`site:\` in the search box followed, with no space, by your website’s address: \`site:yourbusiness.com\`. If you see pills, casinos or text in another language, someone is publishing in your name.
2. **A customer tells you something odd.** A notice asking them to press some keys, a page that opens by itself, an antivirus that complains. Believe them even if you can’t see it. A real check never asks you to press the Windows key.
3. **Google or your hosting company has warned you.** It may be a red screen before your website, an email from the hosting company or a message in [Search Console](https://search.google.com/search-console), Google’s free tool for website owners, under “Security issues”.
4. **Your emails land in spam, or you get bounces for messages you never sent.** Someone may be sending email from your website. They may also just be imitating your address, so ask your hosting company to check.
5. **There are administrators or plugins nobody recognises.** You check this one from the inside, so leave it for last, and only if the other four came out fine. Be suspicious of the ones with security-sounding names too.

There are two free tools for looking without opening the website: [Sucuri SiteCheck](https://sitecheck.sucuri.net/) and [Google’s Safe Browsing report](https://transparencyreport.google.com/safe-browsing/search). If they find something, believe it. If they find nothing, that’s no guarantee, because they only see what’s visible from the outside.

## What to do on day one, in order

The order matters more than speed.

1. **Close it.** Your hosting company can show a maintenance notice instead of the website. That way nobody else is at risk while you fix it.
2. **Keep a copy.** Before touching anything, copy the whole website as it is, label it as infected, and ask for the access logs. Ask for them today: many hosting companies delete them after a few days.
3. **Tell people.** Your team, so nobody goes in on their own. And your customers, if they may have seen something: what happened, who it affects and what each person has to do. No culprits, and no promises you can’t check.
4. **Clean everything at once.** Many of these programs have several pieces that reinstall each other. If you only remove the one you see, it comes back. If you have a backup from before the break-in, restore that one and update it before you open.
5. **Change the passwords**, after cleaning and from a computer you know is healthy. Start with your email, because it’s the one used to recover all the others.
6. **Open and keep watch.** For a week, check the administrators, the plugins and what Google shows about you every day.

If you’ve never done it, steps 2 and 4 are for someone who has. Create a separate account for them and delete it when they finish. Yours is not to be lent.

In Equatorial Guinea, entering a computer system without permission is a crime (article 25 of Law 7/2024). If you decide to report it, the copy and the logs from step 2 will be your evidence.

## Three mistakes that make it worse

- **Deleting the whole website.** It can’t be undone, and you never find out how they got in.
- **Changing only the password.** If the program is still inside, the new one doesn’t bother it.
- **Saying nothing.** Someone who visited your website may have an infected computer and not know it.

## So it doesn’t happen again

People almost always get into a small website through a stolen password, an outdated plugin, a badly made form or an old address nobody remembers. Cheap habits close those doors:

- **One account per person**, with two-step verification, and no accounts for people who have left.
- **Automatic updates** and only the plugins you use. Never “free” copies of paid plugins.
- **A copy outside the server**, and at least one test that it can be restored.
- **Ten minutes a month** to repeat the five signs.

## Quick test

1. Do you know how many people can get into your website’s admin panel?
2. Do you know when it was last updated?
3. Do you have a copy stored outside the server?
4. Do you know who you’d call tonight if something happened?

If you answered no to two or more, it’s worth having it checked before you need it.

## How we do it at BKLN

We check websites, including ones we didn’t build, and explain what we find without jargon and with the urgent things first. If yours is already infected, we clean it and check the doors they may have used to get in. It’s all in [Cybersecurity for businesses](/servicios/ciberseguridad-para-negocios).

And if you’d rather learn to do it yourself, our book [Cybersecurity from scratch](/cursos/ciberseguridad-desde-cero) is free. It’s in Spanish. Four of its twelve modules are about your website, with an exercise where you clean an infected one at no risk.`,
  author: {
    name: 'BKLN Software',
    avatar: '',
    bio: 'The BKLN Software & Systems development team.',
  },
  tags: ['Cybersecurity', 'Website security', 'WordPress', 'Small businesses', 'Equatorial Guinea'],
}
