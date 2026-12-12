// Un solo formulario con cada tipo de campo, todos obligatorios, para ver cada
// variante vacía, con error y llena. Cada grupo y varios campos traen su nota.

import BookOpen from 'lucide-solid/icons/book-open';
import Calendar from 'lucide-solid/icons/calendar';
import Clock from 'lucide-solid/icons/clock';
import Repeat from 'lucide-solid/icons/repeat';
import Tag from 'lucide-solid/icons/tag';
import User from 'lucide-solid/icons/user';
import {
  Button,
  CheckRow,
  ChipsRow,
  ColorRow,
  FieldInput,
  FieldRow,
  FileRow,
  Group,
  IconRow,
  PickerRow,
  SegmentedRow,
  SelectRow,
  SliderRow,
  SwitchRow,
  TextAreaRow,
  TextRow,
} from '../../../src';
import { DESCRIPTION_MAX, SAMPLE } from './validation.constants';
import { useValidationForm } from './validation.hooks';
import {
  COLORS,
  ICONS,
  INTERESTS,
  PEOPLE,
  PERIODS,
  TAGS,
  TOPIC_GROUPS,
  TOPICS,
} from './validation.options';
import { countText, dateText } from './validation.utils';

export default function Validation() {
  const { values, setValues, errorOf, submit, load, reset } =
    useValidationForm();

  return (
    <div class="pg__card">
      <strong>Todos los campos, con validación</strong>
      <p class="pg__muted">
        «Validar» con el formulario vacío muestra todos los errores; cada uno se
        pliega al completar su campo. Donde hay error, la nota se reemplaza por
        él.
      </p>
      <Group
        title="Texto"
        hint="Todos son obligatorios; la nota de cada campo se ve hasta que falla."
      >
        <TextRow
          label="Nombre"
          placeholder="Tu nombre"
          hint="Como aparece en la lista"
          value={values.name}
          onInput={(name) => setValues('name', name)}
          error={errorOf('name')}
        />
        <FieldRow
          label="Monto"
          hint="Formato: 1500 o 1.500,50"
          error={errorOf('amount')}
        >
          <FieldInput
            inputMode="decimal"
            placeholder="0"
            value={values.amount}
            aria-invalid={errorOf('amount') ? 'true' : undefined}
            onInput={(event) => setValues('amount', event.currentTarget.value)}
          />
        </FieldRow>
        <TextAreaRow
          label="Descripción"
          placeholder="Qué es"
          hint={`Hasta ${DESCRIPTION_MAX} caracteres.`}
          value={values.description}
          onInput={(description) => setValues('description', description)}
          error={errorOf('description')}
        />
        <FieldRow
          label="Cantidad"
          hint="Un número entero, de 1 a 99"
          error={errorOf('quantity')}
        >
          <FieldInput
            type="number"
            min={1}
            max={99}
            step={1}
            placeholder="1"
            value={values.quantity}
            aria-invalid={errorOf('quantity') ? 'true' : undefined}
            onInput={(event) =>
              setValues('quantity', event.currentTarget.value)
            }
          />
        </FieldRow>
        <FieldRow
          label="Sitio web"
          hint="Con http:// o https://"
          error={errorOf('url')}
        >
          <FieldInput
            type="url"
            inputMode="url"
            placeholder="https://"
            value={values.url}
            aria-invalid={errorOf('url') ? 'true' : undefined}
            onInput={(event) => setValues('url', event.currentTarget.value)}
          />
        </FieldRow>
      </Group>
      <Group title="Cuándo" hint="Fecha y hora del primer aviso.">
        <PickerRow
          label="Fecha"
          icon={Calendar}
          type="date"
          text={values.date || 'Elegir…'}
          value={values.date}
          valueText={dateText(values.date)}
          onInput={(date) => setValues('date', date)}
          error={errorOf('date')}
        />
        <PickerRow
          label="Hora"
          icon={Clock}
          type="time"
          text={values.time || 'Elegir…'}
          value={values.time}
          onInput={(time) => setValues('time', time)}
          error={errorOf('time')}
        />
        <SegmentedRow
          label="Periodo"
          icon={Repeat}
          hint="Se repite cada periodo"
          options={PERIODS}
          value={values.period}
          onChange={(period) => setValues('period', period)}
          error={errorOf('period')}
        />
      </Group>
      <Group title="Elegir" hint="Cada una abre su hoja.">
        <SelectRow
          label="Persona"
          icon={User}
          items={PEOPLE}
          selection="single"
          placeholder="Nadie"
          showLeading
          value={[...values.person]}
          onChange={(person) => setValues('person', person)}
          error={errorOf('person')}
        />
        <SelectRow
          label="Etiquetas"
          icon={Tag}
          items={TAGS}
          selection="multiple"
          placeholder="Ninguna"
          hint="Hasta cuatro"
          value={[...values.tags]}
          onChange={(tags) => setValues('tags', tags)}
          error={errorOf('tags')}
        />
        <SelectRow
          label="Tema"
          icon={BookOpen}
          items={TOPICS}
          groups={TOPIC_GROUPS}
          selection="single"
          placeholder="Elegir…"
          value={[...values.topic]}
          onChange={(topic) => setValues('topic', topic)}
          error={errorOf('topic')}
        />
      </Group>
      <Group title="Apariencia" hint="Se ven en la tarjeta del elemento.">
        <ColorRow
          label="Color"
          options={COLORS}
          value={values.color}
          onChange={(color) => setValues('color', color)}
          error={errorOf('color')}
        />
        <IconRow
          label="Ícono"
          options={ICONS}
          value={values.icon}
          onChange={(icon) => setValues('icon', icon)}
          error={errorOf('icon')}
        />
        <SliderRow
          label="Nivel"
          hint="Desliza o toca para elegir"
          min={0}
          max={10}
          step={1}
          value={values.level}
          ends={['Nada', 'Mucho']}
          onChange={(level) => setValues('level', level)}
          error={errorOf('level')}
        />
      </Group>
      <Group title="Archivos y opciones">
        <FileRow
          label="Archivo"
          accept=".docx,.md,.json"
          zoneHint="Hasta 5 MB"
          hint="Formatos: .docx, .md o .json"
          file={values.file}
          onFile={(file) =>
            setValues('file', { name: file.name, size: file.size })
          }
          error={errorOf('file')}
        />
        <ChipsRow
          label="Intereses"
          hint="Elige todos los que apliquen"
          options={INTERESTS}
          value={values.interests}
          valueText={countText(values.interests.length, INTERESTS.length)}
          onChange={(interests) => setValues('interests', interests)}
          error={errorOf('interests')}
        />
        <SwitchRow
          label="Avisos"
          hint="Tiene que quedar encendido"
          checked={values.notify}
          onChange={(notify) => setValues('notify', notify)}
          error={errorOf('notify')}
        />
        <CheckRow
          label="Acepto"
          checked={values.accepted}
          onChange={(accepted) => setValues('accepted', accepted)}
          error={errorOf('accepted')}
        />
      </Group>
      <div class="pg__row">
        <Button variant="solid" tone="accent" onClick={submit}>
          Validar
        </Button>
        <Button onClick={() => load(SAMPLE)}>Llenar con ejemplo</Button>
        <Button onClick={reset}>Vaciar</Button>
      </div>
    </div>
  );
}
