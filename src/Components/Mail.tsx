const Mail = () => {
  return (
    <div className="flex md-mx:hidden text-textColor items-center gap-7 fixed bottom-52 -right-60 rotate-90">
      <div className="flex" data-aos-duration="800" data-aos="fade-down-left">
        <a
          href="mailto:abhilashmehta75@gmail.com"
          className="font-mono tracking-wide hover:text-primaryColor hover:-translate-x-1 transition transform duration-300 ease-in-out"
        >
          abhilashmehta75@gmail.com
        </a>
      </div>
      <div className="flex" data-aos-duration="800" data-aos="fade-down-left">
        <a
          href="tel:9760244011"
          className="font-mono tracking-wide hover:text-primaryColor hover:-translate-x-1 transition transform duration-300 ease-in-out"
        >
          9760244011
        </a>
      </div>
      <hr className="border w-40 rounded-full  bg-textColor border-textColor" />
    </div>
  );
};
export default Mail;
