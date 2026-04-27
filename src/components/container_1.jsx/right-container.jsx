import Person from "@/assets/png/person.png"
const Right_Container = () => {
  return (
    <div className="bg-[#0A236D] ml-30  min-h-screen w-[100%]">
      <div className="absolute pr-20   top-40  right-73">
        <img
          className="relative left-60"
          src={Person}
          alt=""
        />
      </div>
    </div>
  );
};

export default Right_Container;
