"""
TEMPORARY, TESTING ONLY. Stores passwords as readable text ("plaintext$secret").
Only enabled when ALLOW_PLAINTEXT_PASSWORDS is on (see settings snippet).
Remove from PASSWORD_HASHERS when testing is done: accounts get re-hashed
automatically the next time each user logs in.
"""
from django.contrib.auth.hashers import BasePasswordHasher
from django.utils.crypto import constant_time_compare


class PlainTextPasswordHasher(BasePasswordHasher):
    algorithm = "plaintext"

    def salt(self):
        return ""

    def encode(self, password, salt=None):
        return f"{self.algorithm}${password}"

    def decode(self, encoded):
        _, _, secret = encoded.partition("$")
        return {"algorithm": self.algorithm, "hash": secret, "salt": ""}

    def verify(self, password, encoded):
        _, _, secret = encoded.partition("$")
        return constant_time_compare(password, secret)

    def safe_summary(self, encoded):
        return {"algorithm": self.algorithm, "hash": "(plaintext)"}

    def must_update(self, encoded):
        return False

    def harden_runtime(self, password, encoded):
        pass
