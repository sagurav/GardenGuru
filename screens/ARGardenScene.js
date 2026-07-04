import React from 'react';
import { ViroARScene, ViroText, ViroARPlaneSelector, Viro3DObject } from 'react-viro';

const ARGardenScene = (props) => {
  const { handleTaskCreation, setDetectedObject } = props;

  const onObjectDetected = (objectType) => {
    setDetectedObject(objectType);
    handleTaskCreation(objectType); // Automatically create a task based on detected object
  };

  return (
    <ViroARScene>
      {/* Detecting a plane and adding objects */}
      <ViroARPlaneSelector>
        {/* Simulate detection of a plant */}
        <Viro3DObject
          source={require('./assets/plant_model.obj')}
          resources={[require('./assets/plant_texture.png')]}
          position={[0, 0, -1]}
          scale={[0.1, 0.1, 0.1]}
          type="OBJ"
          onLoadEnd={() => onObjectDetected('plant')} // Simulate detection of a plant
        />
        {/* Simulate detection of soil */}
        <ViroText
          text="Soil detected"
          position={[0, 0.5, -1]}
          style={{ fontSize: 20, color: 'white' }}
          onLoadEnd={() => onObjectDetected('soil')} // Simulate detection of soil
        />
      </ViroARPlaneSelector>
    </ViroARScene>
  );
};

export default ARGardenScene;
