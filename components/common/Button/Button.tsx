import Link, { type LinkProps } from 'next/link';
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';
import css from './Button.module.css';

export type ButtonVariant = 'primary' | 'outline';

interface BaseButtonProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps | 'href'> &
  Omit<LinkProps, keyof BaseButtonProps | 'href'> & {
    href: string;
  };

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

function isLinkProps(props: ButtonProps): props is LinkButtonProps {
  return typeof props.href === 'string';
}

export default function Button(props: ButtonProps) {
  const { variant = 'primary', className, children } = props;
  const combinedClassName = [css.button, css[variant], className]
    .filter(Boolean)
    .join(' ');

  if (isLinkProps(props)) {
    const { href, ...rest } = props;
    const linkProps = { ...rest };
    delete (linkProps as Partial<BaseButtonProps>).variant;
    delete (linkProps as Partial<BaseButtonProps>).className;
    delete (linkProps as Partial<BaseButtonProps>).children;

    return (
      <Link href={href} className={combinedClassName} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { type = 'button', ...rest } = props;
  const buttonProps = { ...rest };
  delete (buttonProps as Partial<BaseButtonProps>).variant;
  delete (buttonProps as Partial<BaseButtonProps>).className;
  delete (buttonProps as Partial<BaseButtonProps>).children;
  delete (buttonProps as { href?: undefined }).href;

  return (
    <button type={type} className={combinedClassName} {...buttonProps}>
      {children}
    </button>
  );
}
