import EdgeCases from './validation/EdgeCases';
import FooterCases from './validation/FooterCases';
import Validation from './validation/Validation';

export default function FormPage() {
  return (
    <div class="pg__long">
      <Validation />
      <FooterCases />
      <EdgeCases />
    </div>
  );
}
