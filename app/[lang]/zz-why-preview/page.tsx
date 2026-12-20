import WhyVhonani from "@/components/WhyVhonani";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function Preview() {
  const dict = await getDictionary();
  return (
    <main>
      <style>{`[class*="motion-safe:opacity-0"]{opacity:1!important;transform:none!important}`}</style>
      <WhyVhonani dict={dict.why} />
    </main>
  );
}
