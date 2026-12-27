export const showMessage = (templateId) => {
  const template = document.querySelector(`#${templateId}`);
  const fragment = template.content.cloneNode(true);
  const section = fragment.querySelector('section');
  const inner = section.querySelector('div');

  const remove = () => {
    section.remove();
    document.removeEventListener('keydown', onKeyDown);
    document.body.removeEventListener('click', onBodyClick);
  };

  const onKeyDown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      remove();
    }
  };

  const onBodyClick = (evt) => {
    // Закрываем, только если клик вне .success__inner / .error__inner
    if (!inner.contains(evt.target)) {
      remove();
    }
  };

  section.querySelector('button').addEventListener('click', remove);
  document.body.append(section);
  document.addEventListener('keydown', onKeyDown);

  setTimeout(() => {
    document.body.addEventListener('click', onBodyClick);
  }, 0);

  return section;
};
