import ButtonComponent from "./ButonComponent";

export default async function Contact() {
  {
    console.log("checking whether its a client or server component");
  }

  return (
    <div>
      Contact Page
      <ButtonComponent />
    </div>
  );
}
