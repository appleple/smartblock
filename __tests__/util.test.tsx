import Paragraph from '../src/extensions/paragraph';
import { setTextSelection } from 'prosemirror-utils';
import { getEditorViewFromExtensions } from './util';
import { getParentNodeFromState, stripPtag } from '../src/utils';

jest.mock('uuid', () => {
  return {
    v4: jest.fn(() => `test-key-${Math.random().toString(36).substr(2, 9)}`)
  };
});

describe('utils test', () => {
  it('should get proper node from pos', () => {
    const view = getEditorViewFromExtensions([new Paragraph()]);
    view.dispatch(
      setTextSelection(1)(
        view.state.tr
      )
    );
    const node = getParentNodeFromState(view.state);
    expect(node.type.name).toBe('paragraph');
  });

  it('should unwrap the paragraph of a list item', () => {
    expect(stripPtag('<ul><li><p>first</p></li></ul>')).toBe('<ul><li>first</li></ul>');
    expect(stripPtag('<ul><li><p>first</p><ul><li><p>nested</p></li></ul></li></ul>')).toBe(
      '<ul><li>first<ul><li>nested</li></ul></li></ul>'
    );
  });

  it('should keep the paragraphs of a list item that has several', () => {
    expect(stripPtag('<ul><li><p>first</p><p>second</p></li></ul>')).toBe(
      '<ul><li><p>first</p><p>second</p></li></ul>'
    );
  });
});
