export default function Reveal({ as: Tag = 'div', className = '', delay, ...props }) {
  return <Tag className={className} {...props} />;
}
