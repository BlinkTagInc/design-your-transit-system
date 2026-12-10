'use client'

import { colors } from '../data/theme.js'
import Footer from './footer.js'
import Header from './header.js'
import Strategies from './strategies.js'

const Layout = ({ locale }) => {
  return (
    <div id="survey" className="container main-container mx-auto">
      <Header locale={locale} />
      <Strategies locale={locale} />
      <Footer locale={locale} />

      <style jsx global>{`
        body {
          background: ${colors.background};
          font-family: 'Lato', 'Helvetica Neue', Helvetica, Arial, sans-serif;
          line-height: 1.2;
        }

        h1,
        h2,
        h3,
        h4 {
          font-weight: bold;
        }

        h2 {
          font-size: 22px;
          margin-bottom: 10px;
        }

        h3 {
          font-size: 16px;
        }

        h4 {
          font-size: 14px;
        }

        a {
          color: ${colors.link};
        }

        p {
          margin-bottom: 10px;
        }

        a:hover {
          color: ${colors.linkHover};
        }

        .btn {
          display: inline-block;
          color: #212529;
          text-align: center;
          vertical-align: middle;
          user-select: none;
          background-color: transparent;
          border: 1px solid transparent;
          padding: 0.375rem 0.75rem;
          font-size: 1rem;
          line-height: 1.5;
          border-radius: 0.25rem;
          transition:
            color 0.15s ease-in-out,
            background-color 0.15s ease-in-out,
            border-color 0.15s ease-in-out,
            box-shadow 0.15s ease-in-out;
        }

        .btn.disabled,
        .btn:disabled {
          opacity: 0.65;
          cursor: auto;
        }

        .btn-block {
          display: block;
        }

        .btn-light {
          background: ${colors.btnLight};
          color: ${colors.btnLightText};
        }

        .btn-light:hover {
          color: ${colors.btnLightText};
          background: ${colors.btnLightHover};
        }

        .btn-dark {
          background: ${colors.btnDark};
          color: ${colors.btnDarkText};
        }

        .btn-dark:hover {
          background: ${colors.btnDarkHover};
        }

        .btn-dark:disabled {
          color: ${colors.btnDarkDisabled};
        }

        .btn-primary {
          color: #fff;
          background-color: #007bff;
          border-color: #007bff;
        }

        .btn-primary:hover {
          color: #fff;
          background-color: #0069d9;
          border-color: #0062cc;
        }

        .btn-secondary {
          color: #fff;
          background-color: #6c757d;
          border-color: #6c757d;
        }

        .btn-secondary:hover {
          color: #fff;
          background-color: #5a6268;
          border-color: #545b62;
        }

        .bg-dark {
          background-color: ${colors.cardDark};
        }

        .list-disc {
          list-style-type: disc;
        }
      `}</style>

      <style jsx>{`
        .main-container {
          max-width: 960px;
        }
      `}</style>
    </div>
  )
}

export default Layout
