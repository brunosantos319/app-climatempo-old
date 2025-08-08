/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @author Bruno <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type AccordionProps = {
  content: function,
  header: function,
  sections: Object,
};

export type ElementProps = {
  isActive: boolean,
};
