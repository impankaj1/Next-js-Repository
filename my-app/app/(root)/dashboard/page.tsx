import Image from "next/image";

function page() {
  return (
    <div className="flex h-full items-center justify-center">
      <Image src="/logo/logoIcon.png" alt="logo" width={200} height={100} />
    </div>
  );
}

export default page;
