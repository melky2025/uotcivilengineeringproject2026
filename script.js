const stageDetails = {
  1: {
    title: 'Biomass Intake',
    content: '<img src="images/Biomass_Lae.png" alt="Biomass intake process" class="detail-image" style="width: 100%; max-width: 300px; height: auto; margin: 10px 0; border-radius: 8px;"><br>During the biomass intake step of the biomass power plant processing, the raw material, known as biomass feedstock, is carefully managed before processing. The feedstock, which can include agricultural waste, forestry residues, or dedicated energy crops, is typically transported via a conveyor belt to designated storage areas. Proper storage ensures a continuous supply and protects the material from environmental degradation.',
  },
  2: {
    title: 'Combustion',
    content: '<img src="images/Combustion_Unit.png" alt="Biomass intake process" class="detail-image" style="width: 100%; max-width: 300px; height: auto; margin: 10px 0; border-radius: 8px;"><br>Once ready, the stored biomass is fed into the furnace, also known as the combustion chamber, where the organic material is ignited and burned under controlled conditions. This combustion process releases a significant amount of heat energy, which is then used to heat water within a boiler to produce high-pressure steam. This steam drives turbines to generate electricity.',
  },
  3: {
    title: 'Steam Generation',
    content: '<img src="images/Steam_Generation.png" alt="Biomass intake process" class="detail-image" style="width: 100%; max-width: 300px; height: auto; margin: 10px 0; border-radius: 8px;"><br>In this step, the large amount of steam generated during the combustion stage is used to heat water within a boiler to produce high-pressure steam. This steam drives turbines to generate electricity.'
  },
  5: {
    title: 'Generator',
    content: '<img src="images/Generator_Unit.png" alt="Biomass intake process" class="detail-image" style="width: 100%; max-width: 300px; height: auto; margin: 10px 0; border-radius: 8px;"><br>The force of the steam spins the blades of a turbine, which is connected to a generator. The generator then converts the mechanical energy of the spinning turbine into electrical energy.',
  },
  6: {
    title: 'Emissions Control',
    content: '<img src="images/Emission_Control.png" alt="Biomass intake process" class="detail-image" style="width: 100%; max-width: 300px; height: auto; margin: 10px 0; border-radius: 8px;"><br>Effective emission control in biomass power plants involves measures designed to minimize the environmental impact of biomass combustion by capturing or converting pollutants before they are released into the atmosphere. Key technologies include: electrostatic precipitators and Fabric Filters (baghouses) for capturing particulate matter, Selective Catalytic Reduction (SCR) and Selective Non-Catalytic Reduction (SNCR) that convert harmful nitrogen oxides into harmless nitrogen and water, Wet Scrubbers that removes Sulfur Dioxide (SO2) and other acid gases.',
  },
};

const detailCard = document.querySelector('#detailCard');
const resetButton = document.querySelector('#resetButton');
const stages = document.querySelectorAll('.stage, .turbine-group');
const stageImages = document.querySelectorAll('.stage-image');

function clearHighlights() {
  stages.forEach((node) => node.classList.remove('highlight'));
}

function hideAllImages() {
  stageImages.forEach((image) => image.classList.remove('visible'));
}

function showStageImage(stageId) {
  hideAllImages();
  const imageElement = document.getElementById(`stage-${stageId}-image`);
  if (imageElement) {
    imageElement.classList.add('visible');
  }
}

function showDetail(stageId) {
  const detail = stageDetails[stageId];
  if (!detail) return;
  detailCard.innerHTML = `
    <h2>${detail.title}</h2>
    <p>${detail.content}</p>
  `;
}

function resetView() {
  clearHighlights();
  hideAllImages();
  detailCard.innerHTML = `
    <h2>Plant process</h2>
    <p>Select a stage to learn more about its role in the biomass power plant.</p>
  `;
}

stages.forEach((stage) => {
  const stageId = stage.dataset.stage;
  if (!stageId) return;

  stage.addEventListener('mouseenter', () => {
    clearHighlights();
    stage.classList.add('highlight');
  });

  stage.addEventListener('mouseleave', () => {
    stage.classList.remove('highlight');
  });

  stage.addEventListener('click', () => {
    clearHighlights();
    stage.classList.add('highlight');
    showDetail(stageId);
    showStageImage(stageId);
  });
});

resetButton.addEventListener('click', () => {
  resetView();
});

resetView();
hideAllImages();
