import { FC, SVGProps } from 'react'
import GoogleMinifyIcon from '@/ui/icons/GoogleMinify'
import LinkedinIcon from '@/ui/icons/Linkedin'
import TrustPilotIcon from '@/ui/icons/TrustPilot'
import FacebookIcon from '@/ui/icons/Facebook'
import InstagramIcon from '@/ui/icons/Instagram'
import TwitterIcon from '@/ui/icons/Twitter'
import { IModalPayload } from '@/types'
import { BUSINESS } from '@/config/business'

interface INavData {
  socials: {
    title: string
    icon: FC<SVGProps<SVGSVGElement>>
    href: string
  }[]
  main: {
    title: string
    nav: { label: string; href?: string; modal?: IModalPayload }[]
  }[]
  secondary: { title: string; href: string }[]
}

export const navData: INavData = {
  socials: [
    {
      title: 'Google',
      icon: GoogleMinifyIcon,
      href: BUSINESS.googleProfileUrl,
    },
    {
      title: 'LinkedIn',
      icon: LinkedinIcon,
      href: 'https://www.linkedin.com/company/luminar-capital/',
    },
    {
      title: 'TrustPilot',
      icon: TrustPilotIcon,
      href: 'https://www.trustpilot.com/review/luminarcapital.com',
    },
    {
      title: 'Facebook',
      icon: FacebookIcon,
      href: 'https://www.facebook.com/share/1K71fM8RP1/?mibextid=wwXIfr',
    },
    {
      title: 'Instagram',
      icon: InstagramIcon,
      href: 'https://www.instagram.com/luminarcapital/',
    },
    {
      title: 'X',
      icon: TwitterIcon,
      href: 'https://x.com/luminarcapital',
    },
  ],
  main: [
    {
      title: 'Financing Options',
      nav: [
        {
          label: 'Revenue Based Financing',
          href: '/financing-options?origin=0&scroll=true',
        },
        {
          label: 'Early Repayment Discounts',
          href: '/financing-options?origin=1&scroll=true',
        },
        {
          label: 'Luminar Line',
          href: '/financing-options?origin=2&scroll=true',
        },
        {
          label: 'Term Loans',
          href: '/financing-options?origin=3&scroll=true',
        },
      ],
    },
    {
      title: 'Discover',
      nav: [
        {
          label: 'Partners',
          href: '/partners',
        },
        {
          label: 'Why Luminar',
          href: '/why-luminar',
        },
        {
          label: 'Enlightenment Center',
          href: '/enlightenment-center',
        },
      ],
    },
    {
      title: 'Resources',
      nav: [
        {
          label: 'Contact Us',
          href: '/contact',
        },
        {
          label: 'Become a Partner',
          modal: { modal: 'partner', size: 'lg' },
        },
        {
          label: 'Apply for Financing',
          modal: { modal: 'financing', size: 'xl' },
        },
      ],
    },
  ],
  secondary: [
    {
      title: 'Privacy Policy',
      href: '/privacy-policy',
    },
    {
      title: 'Terms of Service',
      href: '/terms-of-service',
    },
  ],
}
