import React from 'react';
// The one place allowed to use react-router's Link/Navigate directly (see eslint.config.js).
// eslint-disable-next-line no-restricted-imports
import { Link, Navigate, type LinkProps } from 'react-router-dom';
import { useLocalizePath } from './localeContext';

type Props = Omit<LinkProps, 'to'> & { to: string };

/** A router Link whose `to` is an unprefixed site path ('/physicians'), kept in the current language. */
export const LocalizedLink: React.FC<Props> = ({ to, ...rest }) => {
  const localize = useLocalizePath();
  return <Link to={localize(to)} {...rest} />;
};

/** Redirect to an unprefixed site path, kept in the current language. */
export const LocalizedNavigate: React.FC<{ to: string }> = ({ to }) => {
  const localize = useLocalizePath();
  return <Navigate to={localize(to)} replace />;
};
