type AvatarProps = {
  name: string;
  lastName: string;
};

export default function Avatar({ name, lastName }: AvatarProps) {
  const initials = `${name[0]}${lastName[0]}`.toUpperCase();

  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
      {initials}
    </div>
  );
}
