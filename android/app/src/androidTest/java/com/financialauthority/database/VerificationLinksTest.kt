package com.financialauthority.database

import androidx.activity.ComponentActivity
import androidx.compose.foundation.layout.requiredWidth
import androidx.compose.material3.MaterialTheme
import androidx.compose.ui.Modifier
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.unit.dp
import com.financialauthority.database.ui.countries.CountriesScreen
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test

class VerificationLinksTest {
    @get:Rule
    val composeTestRule = createAndroidComposeRule<ComponentActivity>()

    @Test
    fun italianBankingLinkOpensSavingsPage() {
        verifyLinks("it", "Verifica Avvocati", "Verifica Bancaria", 360)
    }

    @Test
    fun englishLinksRemainVisibleOnNarrowScreen() {
        verifyLinks("en", "Verify Lawyers", "Banking Safety", 320)
    }

    private fun verifyLinks(language: String, lawyersLabel: String, bankingLabel: String, width: Int) {
        val openedUrls = mutableListOf<String>()
        composeTestRule.setContent {
            MaterialTheme {
                CountriesScreen(
                    countries = emptyList(),
                    favorites = emptySet(),
                    starVotes = emptyMap(),
                    onVoteStar = {},
                    modifier = Modifier.requiredWidth(width.dp),
                    language = language,
                    onOpen = {},
                    onOpenUrl = { openedUrls.add(it) }
                )
            }
        }

        composeTestRule.onNodeWithText(lawyersLabel).assertIsDisplayed().performClick()
        composeTestRule.onNodeWithText(bankingLabel).assertIsDisplayed().assertIsEnabled().performClick()
        composeTestRule.runOnIdle {
            assertEquals(
                listOf(
                    "https://www.amevfirenze.it/barpedia/",
                    "https://www.amevfirenze.it/tutela-attiva-risparmio/index.html#esame-preventivo-title"
                ),
                openedUrls
            )
        }
    }
}
