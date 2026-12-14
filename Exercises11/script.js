const button = document.querySelector('#skills-button');
const skills = [
  { input: 'percent-one', value: 'skill-one-value', bar: 'skill-one-bar' },
  { input: 'percent-two', value: 'skill-two-value', bar: 'skill-two-bar' },
  { input: 'percent-three', value: 'skill-three-value', bar: 'skill-three-bar' }
];

button.addEventListener('click', () => {
  const values = skills.map((skill) => Number(document.querySelector(`#${skill.input}`).value));
  if (values.some((value) => !value || value < 1 || value > 100)) {
    alert('Please enter a number from 1 to 100 for every skill.');
    return;
  }
  skills.forEach((skill, index) => {
    document.querySelector(`#${skill.value}`).textContent = `${values[index]}%`;
    document.querySelector(`#${skill.bar}`).style.width = `${values[index]}%`;
  });
  button.textContent = 'Skills revealed!';
});
