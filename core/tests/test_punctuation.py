import unittest

from src.services.punctuation import DashFilter


def run(*pieces):
    dashes = DashFilter()
    return "".join([dashes.feed(p) for p in pieces]) + dashes.flush()


class Dashes(unittest.TestCase):
    def test_removed_however_the_stream_is_split(self):
        text = "Homes \u2014 in Ikeja\u2014sell fast, \u2014 from 450\u2014800.\n\u2014 Team \u2014"
        wanted = "Homes, in Ikeja, sell fast, from 450-800.\nTeam"
        self.assertEqual(run(text), wanted)
        for cut in range(len(text)):
            self.assertEqual(run(text[:cut], text[cut:]), wanted, cut)
        self.assertEqual(run(*text), wanted)

    def test_other_text_is_untouched(self):
        text = "A well-known 2\u20133 bed home.\n\n- one\n- two  "
        self.assertEqual(run(*text), text)
