function PinCard({ image, title }) {
  return (
    <div className="pin-card">
      <img src={image} alt={title} />
      <p>{title}</p>
    </div>
  );
}

export default PinCard;