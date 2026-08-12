import { content } from '../data/content';
import { Grid } from './Grid';

export function Technique() {
  return (
    <section
      id="technique"
      className="scroll-mt-20 border-b border-dashed border-ink py-20 md:py-28"
    >
      <Grid>
        <div className="col-span-12 mb-12 md:col-span-10 md:col-start-2">
          <p className="mb-4 text-[0.75rem] font-bold uppercase tracking-[0.28em] text-ink">
            03 / Process
          </p>
          <h2>Technique</h2>
        </div>

        <article className="col-span-12 border border-ink p-6 md:col-span-6 md:p-8">
          <h3 className="mb-8">Working Principle</h3>
          <ol className="m-0 list-none space-y-8 p-0">
            {content.steps.map((step) => (
              <li key={step.number} className="relative overflow-hidden pt-2">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1 -top-3 select-none text-[5.5rem] font-bold leading-none text-ink/[0.1]"
                >
                  {step.number}
                </span>
                <h3 className="relative">{step.title}</h3>
                <p className="relative mt-2 max-w-[42ch]">{step.body}</p>
              </li>
            ))}
          </ol>
        </article>

        <article className="col-span-12 border border-ink p-6 md:col-span-6 md:p-8">
          <h3 className="mb-8">Materials</h3>
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Primary materials used in screen printing</caption>
            <tbody>
              {content.materials.map((material) => (
                <tr key={material.name} className="border-b border-mute align-top last:border-b-0">
                  <th
                    scope="row"
                    className="w-[34%] py-4 pr-4 text-[0.875rem] font-bold uppercase tracking-[0.12em]"
                  >
                    {material.name}
                  </th>
                  <td className="py-4">{material.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </Grid>
    </section>
  );
}
