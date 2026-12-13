import GiftBox from './GiftBox';
import SmartImage from './SmartImage';
import DateScene from './DateScenes';

/** One selectable date gift. Selecting it opens the box and reveals the photo + description. */
export default function DateOptionCard({ option, photo, selected, onSelect, index }) {
  return (
    <article className={`date-card date-card--${option.id} ${selected ? 'is-selected' : ''}`} style={{ '--i': index }}>
      <div className="date-card__stage">
        <GiftBox
          open={selected}
          colors={option.box}
          label={selected ? `${option.title} (chosen)` : `${option.label} – choose this gift`}
          pressed={selected}
          onClick={() => onSelect(option.id)}
        >
          <span className="polaroid">
            <SmartImage src={photo} alt={selected ? option.title : ''} hint={`page3/${option.id}-date.jpg`} />
          </span>
        </GiftBox>
        {selected && <span className="date-card__badge">chosen ♡</span>}
      </div>
      <h3 className="date-card__title" key={selected ? 'title' : 'label'}>
        {selected ? option.title : option.label}
      </h3>
      <div className="date-card__reveal" aria-live="polite">
        <div className="date-card__reveal-inner">
          {selected && (
            <>
              <DateScene scene={option.scene} />
              <p className="date-card__text">{option.description}</p>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
