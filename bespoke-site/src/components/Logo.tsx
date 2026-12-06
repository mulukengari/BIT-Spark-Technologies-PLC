import Image from "next/image";

export default function Logo() {
  return (
    <span className="brand-lockup" aria-label="BSMH logo">
      <Image
        src="/Company Logo/Updated BST.png"
        alt="BIT SPARK Technologies logo"
        width={260}
        height={90}
        className="brand-image"
        loading="eager"
      />
    </span>
  );
}
