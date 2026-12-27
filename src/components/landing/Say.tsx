import { Fragment } from 'react';

/** Big words that rise out of the line they stand on, one after another, when
 *  their section arrives. One string per line. */
const Say = ({ lines, from = 0 }: { lines: string[]; from?: number }) => {
  let n = from;
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && (
            <>
              {' '}
              <br />
            </>
          )}
          {line.split(' ').map((word, j) => (
            <Fragment key={word + j}>
              {j > 0 && ' '}
              <span className="word">
                <span style={{ transitionDelay: `${n++ * 70}ms` }}>{word}</span>
              </span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </>
  );
};

export default Say;
