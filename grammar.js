module.exports = grammar({
  name: "xit",

  extras: (_$) => [],

  conflicts: ($) => [[$.description], [$._continuation]],
  inline: ($) => [$.empty_line],

  rules: {
    document: ($) => seq(repeat(choice($.headline, seq($.task, $._newline), $.empty_line)), optional($.task)),
    _newline: (_$) => /\r?\n/,
    headline: ($) => prec.right(seq(/[^\[ \r\n][^\r\n]*/, optional($._newline))),
    empty_line: ($) => seq(repeat(" "), $._newline),
    task: ($) => choice($.open_task, $.checked_task, $.ongoing_task, $.obsolete_task, $.in_question_task),
    indent: ($) => seq(token(/[ ]{4}/), $.other_line),
    main_line: ($) =>
      seq(
        // Dots and exclamation marks that are not a priority are text: glued to a word (`.hidden`, `!-`, `.#tag`), or
        // with dots between or on both sides of the exclamation marks (`.!.`).
        choice(
          token(/[^!.\r\n#-][^\r\n#-]*/),
          token(/[!.]+[^!. \r\n#-][^\r\n#-]*/),
          token(/(\.+!+\.|!+\.+!)[!.]*/),
          seq(choice(/!+\.*/, /\.+!*/), choice($.tag, $.due_date, "#", "-")),
          $.tag,
          $.due_date,
          "#",
          "-",
        ),
        repeat(choice(token(/[^\r\n#-]+/), $.tag, $.due_date, "#", "-")),
      ),
    other_line: ($) => repeat1(choice(token(/[^\r\n#-]+/), $.tag, $.due_date, "#", "-")),
    tag: (_$) => token(prec(1, /#[\p{L}0-9_-]+(=("[^"\r\n]*"|'[^'\r\n]*'|[\p{L}0-9_-]*))?/)),
    due_date: (_$) =>
      token(
        prec(
          1,
          /-> [0-9]{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12][0-9]|3[01]))?|\/(0[1-9]|1[0-2])(\/(0[1-9]|[12][0-9]|3[01]))?|[-/](W(0[1-9]|[1-4][0-9]|5[0-3])|Q[1-4]))?/,
        ),
      ),
    open_checkbox: (_$) => "[ ]",
    open_task: ($) => seq($.open_checkbox, optional(seq(" ", optional($.description)))),
    checked_checkbox: (_$) => "[x]",
    checked_task: ($) => seq($.checked_checkbox, optional(seq(" ", optional($.description)))),
    ongoing_checkbox: (_$) => "[@]",
    ongoing_task: ($) => seq($.ongoing_checkbox, optional(seq(" ", optional($.description)))),
    obsolete_checkbox: (_$) => "[~]",
    obsolete_task: ($) => seq($.obsolete_checkbox, optional(seq(" ", optional($.description)))),
    in_question_checkbox: (_$) => "[?]",
    in_question_task: ($) => seq($.in_question_checkbox, optional(seq(" ", optional($.description)))),
    description: ($) =>
      choice(
        seq($.priority, optional(seq(" ", optional($.main_line))), optional($._continuation)),
        seq($.main_line, optional($._continuation)),
      ),
    _continuation: ($) => seq($._newline, repeat(seq($.indent, $._newline)), $.indent),
    priority: (_$) => choice(/!+\.*/, /\.+!*/),
  },
});
