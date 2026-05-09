#!/bin/bash

COMMIT_MSG=$(cat "$(git rev-parse --git-dir)/COMMIT_EDITMSG")

PATTERN="^(feat|fix|refactor|docs|chore|test): \[((MDCR-[0-9]+)|(NO_JIRA))\] .*"

if ! [[ "$COMMIT_MSG" =~ $PATTERN ]]; then
    echo -e "\eError: Commit message does not match the required format.\e"
    echo -e "\ePlease use the format: <type>: [TASK-NUMBER] or [NO_JIRA] <description>\e"
    echo -e "\eYour commit message: \e$COMMIT_MSG\e"
    echo -e "\eUse examples: feat: [MDCR-1371] implement search box\e"
    echo -e "\e              refactor: [NO_JIRA] refactor search box\e"
    echo -e "\eYour can see the rule in CONTRIBUTION.md file in section <Commits Rules>\e"
    exit 1
fi

exit 0
