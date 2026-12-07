import { Link } from 'react-router'

const base =
  'inline-flex items-center justify-center gap-2 font-medium transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
  'dark:focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary:
    'bg-primary text-concrete hover:bg-primary/90 ' +
    'dark:bg-accent dark:text-everglade dark:hover:bg-accent/90',
  gold: 'bg-accent text-everglade hover:bg-accent/90',
  dark: 'bg-everglade text-concrete hover:bg-everglade/90',
  ghost: 'border border-line bg-panel text-content hover:bg-card',
}

const sizes = {
  sm: 'px-2.5 py-1 text-[12px]',
  md: 'px-3.5 py-1.5 text-[12px]',
  lg: 'px-5 py-2.5 text-[13.5px]',
  icon: 'size-9',
}

// `to` navigates inside the app (router link), `href` is a plain link, neither renders a button.
export default function Button({
  variant = 'primary',
  size = 'md',
  pill = false,
  className = '',
  href,
  to,
  ...props
}) {
  const classes = `${base} ${pill ? 'rounded-full' : 'rounded-md'} ${variants[variant]} ${sizes[size]} ${className}`

  if (to) return <Link to={to} className={classes} {...props} />
  if (href) return <a href={href} className={classes} {...props} />
  return <button type="button" className={classes} {...props} />
}
