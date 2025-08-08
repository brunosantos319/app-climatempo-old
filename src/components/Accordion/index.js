/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @author Bruno <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState} from 'react';
import {View, TouchableOpacity} from 'react-native';
import RNAccordion from 'react-native-collapsible/Accordion';
import type {AccordionProps} from './_types';
import {TabsEvents} from '~/lib/Analytics';

const Accordion = (props: AccordionProps): React$Node => {
  // Local variables
  const [actives, setActives] = useState([]);

  // Function that renders content of accordion item
  function RenderContent(item, index, isActive): React$Node | null {
    if (isActive) {
      return <props.content item={item} index={index} isActive={isActive} />;
    }

    return null;
  }

  // Function that renders header of accordion item
  function RenderHeader(item, index, isActive): React$Node {
    if (isActive) {
      TabsEvents.FifteenDays(index, isActive);
    }
    return <props.header item={item} index={index} isActive={isActive} />;
  }

  // Update if accordion is open or closed
  function Change(sections) {
    setActives(sections);
  }

  return (
    <View>
      <RNAccordion
        activeSections={actives}
        renderContent={RenderContent}
        renderHeader={RenderHeader}
        sections={props.sections}
        touchableComponent={TouchableOpacity}
        onChange={Change}
      />
    </View>
  );
};

export default Accordion;
