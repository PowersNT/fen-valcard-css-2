const ValCard = ({ name }) => {
  return (
    <>
      <h1>Happy Valentine's Day, {name}!</h1>
      <img
        src="./src/assets/heart-sailor-cat.jpg"
        alt="A tabby cat in a yellow rain slicker is steering a sailboat with a white sail emblazoned with a red heart"
      />
      <p>Fair winds and following seas, Valentine!</p>
    </>
  );
};

export default ValCard;
