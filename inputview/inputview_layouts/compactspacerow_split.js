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
goog.provide('i18n.input.chrome.inputview.layouts.CompactSpaceRowSplit');

goog.require('i18n.input.chrome.inputview.ConditionName');
goog.require('i18n.input.chrome.inputview.layouts.util');


goog.scope(function() {
var layouts = i18n.input.chrome.inputview.layouts;
var util = layouts.util;


/**
 * Creates the split compact keyboard spaceKey row.
 * The space key is divided into left and right parts with a gap in between.
 * @return {!Object} The split compact spaceKey row.
 */
layouts.CompactSpaceRowSplit.create = function() {
  var digitSwitcher = util.createKey({
    'widthInWeight': 1.078125
  });
  var globeOrSymbolKey = util.createKey({
    'condition': i18n.input.chrome.inputview.ConditionName.SHOW_GLOBE_OR_SYMBOL,
    'widthInWeight': 1
  });
  var menuKey = util.createKey({
    'condition': i18n.input.chrome.inputview.ConditionName.SHOW_MENU,
    'widthInWeight': 1
  });
  var slashKey = util.createKey({
    'widthInWeight': 1
  });
  var spaceLeft = util.createKey({
    'widthInWeight': 1.5
  });
  var gapKey = util.createKey({
    'widthInWeight': 0.5,
    'heightInWeight': 1,
    'iconCssClass': 'inputview-gap-key'
  });
  var spaceRight = util.createKey({
    'widthInWeight': 2
  });
  var comma = util.createKey({
    'widthInWeight': 1
  });
  var period = util.createKey({
    'widthInWeight': 1
  });
  var hide = util.createKey({
    'widthInWeight': 1.078125
  });

  menuKey['spec']['giveWeightTo'] = spaceLeft['spec']['id'];
  globeOrSymbolKey['spec']['giveWeightTo'] = spaceLeft['spec']['id'];

  var spaceKeyRow = util.createLinearLayout({
    'id': 'spaceKeyrow',
    'children': [digitSwitcher, globeOrSymbolKey, menuKey, slashKey,
      spaceLeft, gapKey, spaceRight, comma, period, hide]
  });
  return spaceKeyRow;
};

});  // goog.scope
