// Copyright 2014 The ChromeOS IME Authors. All Rights Reserved.
// limitations under the License.
// See the License for the specific language governing permissions and
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// distributed under the License is distributed on an "AS-IS" BASIS,
// Unless required by applicable law or agreed to in writing, software
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// You may obtain a copy of the License at
// you may not use this file except in compliance with the License.
// Licensed under the Apache License, Version 2.0 (the "License");
//
goog.provide('i18n.input.chrome.inputview.layouts.RowsOfCompactSplit');
goog.require('i18n.input.chrome.inputview.layouts.util');

goog.scope(function() {
var layouts = i18n.input.chrome.inputview.layouts;
var util = layouts.util;


/**
 * Creates the top three rows for split compact qwerty keyboard.
 * Each row is divided into left and right halves with a gap key in the middle.
 *
 * @return {!Array.<!Object>} The rows.
 */
layouts.RowsOfCompactSplit.create = function() {
  var baseKeySpec = {
    'widthInWeight': 1,
    'heightInWeight': 1
  };

  // Gap key: invisible separator between left and right halves
  var gapKey = util.createKey({
    'widthInWeight': 0.5,
    'heightInWeight': 1,
    'iconCssClass': 'inputview-gap-key'
  });

  // Row1: 5 keys + gap + 5 keys + backspace
  var keySequenceOf5 = util.createKeySequence(baseKeySpec, 5);
  var backspaceKey = util.createKey({
    'widthInWeight': 1.15625
  });
  var row1 = util.createLinearLayout({
    'id': 'row1',
    'children': [keySequenceOf5, gapKey, keySequenceOf5, backspaceKey]
  });

  // Row2: padding + 4 keys + gap + 4 keys + enter
  var leftKeyWithPadding = util.createKey({
    'widthInWeight': 1.5
  });
  var keySequenceOf4 = util.createKeySequence(baseKeySpec, 4);
  var gapKey2 = util.createKey({
    'widthInWeight': 0.5,
    'heightInWeight': 1,
    'iconCssClass': 'inputview-gap-key'
  });
  var keySequenceOf4Right = util.createKeySequence(baseKeySpec, 4);
  var enterKey = util.createKey({
    'widthInWeight': 1.65625
  });
  var row2 = util.createLinearLayout({
    'id': 'row2',
    'children': [leftKeyWithPadding, keySequenceOf4, gapKey2,
      keySequenceOf4Right, enterKey]
  });

  // Row3: shift_left + 4 keys + gap + 5 keys + shift_right
  var shiftLeftKey = util.createKey({
    'widthInWeight': 1.078125
  });
  var keySequenceOf4Left = util.createKeySequence(baseKeySpec, 4);
  var gapKey3 = util.createKey({
    'widthInWeight': 0.5,
    'heightInWeight': 1,
    'iconCssClass': 'inputview-gap-key'
  });
  var keySequenceOf5Right = util.createKeySequence(baseKeySpec, 5);
  var shiftRightKey = util.createKey({
    'widthInWeight': 1.078125
  });
  var row3 = util.createLinearLayout({
    'id': 'row3',
    'children': [shiftLeftKey, keySequenceOf4Left, gapKey3,
      keySequenceOf5Right, shiftRightKey]
  });

  return [row1, row2, row3];
};

});  // goog.scope
