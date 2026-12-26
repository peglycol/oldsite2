import ProfileCard from "../components/ProfileCard";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="px-5">
      <div className="rows-2 mx-auto flex max-w-6xl flex-col gap-10 py-20 md:columns-2 md:flex-row">
        <ProfileCard />

        <div className="flex flex-col gap-5 text-white">
          <h1 className="text-4xl">peglycol</h1>
          <p>
            Description stuff.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
